/**
 * OP_NET Testnet Configuration
 * ─────────────────────────────
 * Update these addresses after deploying your contracts to testnet.
 * Values are read by the frontend to pre-populate contract fields.
 *
 * All addresses are OP_NET P2OP (bc1p…) taproot addresses.
 */

const config = {
  // ── Network ──────────────────────────────────────────────────────────────
  network:        'testnet',          // 'testnet' | 'mainnet'
  chainId:        2,                  // 1=mainnet, 2=testnet
  rpcUrl:         'https://testnet.opnet.org/rpc',
  opscanBaseUrl:  'https://testnet.opscan.io',

  // ── Your deployed contract address (fill after deployment) ───────────────
  lockerAddress:  import.meta.env.VITE_LOCKER_ADDRESS  || 'bc1p_YOUR_LOCKER_P2OP_ADDRESS',

  // ── MotoSwap ecosystem (testnet) ─────────────────────────────────────────
  motoswap: {
    factory:  import.meta.env.VITE_MOTOSWAP_FACTORY  || 'bc1p_MOTOSWAP_FACTORY_TESTNET',
    router:   import.meta.env.VITE_MOTOSWAP_ROUTER   || 'bc1p_MOTOSWAP_ROUTER_TESTNET',
    motoChef: import.meta.env.VITE_MOTOCHEF           || 'bc1p_MOTOCHEF_TESTNET',
  },

  // ── Known LP pairs (testnet) ──────────────────────────────────────────────
  knownPairs: [
    {
      id:       'moto-pill',
      label:    'MOTO-PILL',
      address:  import.meta.env.VITE_PAIR_MOTO_PILL || 'bc1p_MOTO_PILL_PAIR_TESTNET',
      token0:   'MOTO',
      token1:   'PILL',
    },
    {
      id:       'moto-btc',
      label:    'MOTO-tBTC',
      address:  import.meta.env.VITE_PAIR_MOTO_BTC  || 'bc1p_MOTO_BTC_PAIR_TESTNET',
      token0:   'MOTO',
      token1:   'tBTC',
    },
    {
      id:       'pill-btc',
      label:    'PILL-tBTC',
      address:  import.meta.env.VITE_PAIR_PILL_BTC  || 'bc1p_PILL_BTC_PAIR_TESTNET',
      token0:   'PILL',
      token1:   'tBTC',
    },
  ],

  // ── Token addresses (testnet) ─────────────────────────────────────────────
  tokens: {
    moto: import.meta.env.VITE_TOKEN_MOTO || 'bc1p_MOTO_TESTNET',
    pill: import.meta.env.VITE_TOKEN_PILL || 'bc1p_PILL_TESTNET',
  },

  // ── Faucets ────────────────────────────────────────────────────────────────
  faucets: {
    tbtc: 'https://faucet.opnet.org',
    pill: 'https://testnet.motoswap.org/faucet',
  },

  // ── Block timing ──────────────────────────────────────────────────────────
  avgBlockMinutes: 2,   // testnet ~2 min/block vs mainnet ~10 min/block
};

export default config;
