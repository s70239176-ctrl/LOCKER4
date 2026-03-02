#!/usr/bin/env node
/**
 * scripts/deploy-contract.js
 * ──────────────────────────
 * Builds and deploys the LiquidityLocker contract to OP_NET testnet.
 *
 * Usage:
 *   node scripts/deploy-contract.js [--network testnet|mainnet]
 *
 * Prerequisites:
 *   1. npm ci run in /contract
 *   2. OP_WALLET private key set via OPNET_PRIVATE_KEY env var
 *   3. Sufficient tBTC balance on the deploying address
 */

import { execSync }  from 'child_process';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT      = resolve(__dirname, '..');
const CONTRACT  = resolve(ROOT, 'contract');
const WASM_PATH = resolve(CONTRACT, 'dist', 'LiquidityLocker.wasm');

// ── Args ─────────────────────────────────────────────────────────────────────
const args    = process.argv.slice(2);
const network = args.includes('--network')
  ? args[args.indexOf('--network') + 1]
  : 'testnet';

if (!['testnet', 'mainnet'].includes(network)) {
  console.error('❌  Invalid network. Use: testnet | mainnet');
  process.exit(1);
}

// ── Safety guard for mainnet ──────────────────────────────────────────────────
if (network === 'mainnet') {
  console.warn('\n⚠️  MAINNET DEPLOYMENT — are you sure? Press Ctrl+C to abort.\n');
  await new Promise(r => setTimeout(r, 5000));
}

console.log(`\n⬡  MotoSwap LiquidityLocker — Deploy to ${network.toUpperCase()}\n`);

// ── Step 1: Build ─────────────────────────────────────────────────────────────
console.log('📦  Building WASM...');
try {
  execSync('npm run build', { cwd: CONTRACT, stdio: 'inherit' });
} catch {
  console.error('❌  Build failed');
  process.exit(1);
}

if (!existsSync(WASM_PATH)) {
  console.error('❌  WASM not found at', WASM_PATH);
  process.exit(1);
}

const wasmSize = readFileSync(WASM_PATH).length;
console.log(`✅  WASM built — ${(wasmSize / 1024).toFixed(1)} KB`);

// ── Step 2: Deploy ────────────────────────────────────────────────────────────
console.log(`\n🚀  Deploying to ${network}...`);
try {
  const output = execSync(
    `opnet contract deploy --wasm ${WASM_PATH} --network ${network} --fee 1000`,
    { cwd: CONTRACT, encoding: 'utf8' }
  );
  console.log(output);

  // Extract P2OP address from output (opnet CLI prints it as "Contract address: bc1p...")
  const match = output.match(/Contract address:\s*(bc1p\S+)/i);
  if (match) {
    const contractAddress = match[1];
    console.log(`\n✅  Contract deployed at: ${contractAddress}`);
    console.log(`\n📋  Next steps:`);
    console.log(`   1. Add to Railway env vars: VITE_LOCKER_ADDRESS=${contractAddress}`);
    console.log(`   2. Verify on OPScan: https://${network === 'testnet' ? 'testnet.' : ''}opscan.io/contract/${contractAddress}`);
    console.log(`   3. Call setFactory(<MOTOSWAP_FACTORY_ADDRESS>) as admin`);

    // Save address to a local file for reference
    const deployInfo = {
      network,
      contractAddress,
      deployedAt: new Date().toISOString(),
    };
    writeFileSync(
      resolve(ROOT, 'deploy-info.json'),
      JSON.stringify(deployInfo, null, 2)
    );
    console.log(`\n💾  Saved to deploy-info.json`);
  }
} catch (err) {
  console.error('❌  Deployment failed:', err.message);
  process.exit(1);
}
