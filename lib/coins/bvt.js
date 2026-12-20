/*
  info from:
    https://github.com/bitvault-developers/bitvault-node/blob/main/src/kernel/chainparams.cpp
*/

var common = {
  name: 'BitVault',
  per1: 1e8,
  unit: 'BVT',
  messagePrefix: '\x19BitVault Signed Message:\n'
}

var main = Object.assign({}, {
  hashGenesisBlock: 'a895abd339dd3ff5e777f92ca892ec24f566e73da08779eb82264cd146bd06db',
  // nDefaultPort
  port: 29433,
  protocol: {
    // pchMessageStart
    magic: 0xdbc1c0fb // careful, sent over wire as little endian
  },
  bech32: 'bv',
  // vSeeds
  seedsDns: [],
  // base58Prefixes
  versions: {
    bip32: {
      private: 0x0488ade4,
      public: 0x0488b21e
    },
    bip44: 2702,
    private: 0xb0,
    public: 0x32,
    scripthash: 0x6e
  }
}, common)

module.exports = {
  main
}
