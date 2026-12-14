/*
  info from:
    https://github.com/MazaCoin/maza/blob/master/src/chainparams.cpp
*/

var common = {
  name: 'MazaCoin',
  per1: 1e8,
  unit: 'MAZA',
  messagePrefix: '\x15Maza Signed Message:\n'
}

var main = Object.assign({}, {
  hashGenesisBlock: '00000c7c73d8ce604178dae13f0fc6ec0be3275614366d44b1b4b5c6e238c60c',
  // nDefaultPort
  port: 12835,
  portRpc: 12832,
  protocol: {
    // pchMessageStart
    magic: 0xdf03b5f8 // careful, sent over wire as little endian
  },
  bech32: 'maza',
  // vSeeds
  seedsDns: [
    'node.mazacoin.org',
    'seed.mazanode.com'
  ],
  // base58Prefixes
  versions: {
    bip32: {
      private: 0x0488ade4,
      public: 0x0488b21e
    },
    bip44: 13,
    private: 0xe0,
    public: 0x32,
    scripthash: 0x09
  }
}, common)

var test = Object.assign({}, {
  hashGenesisBlock: '000003ae7f631de18a457fa4fa078e6fa8aff38e258458f8189810de5d62cede',
  port: 11835,
  portRpc: 11832,
  protocol: {
    magic: 0x01a9fe05
  },
  bech32: 'tmaza',
  seedsDns: [
    'mazatest.cryptoadhd.com',
    'testnet.seed.mazanode.com'
  ],
  versions: {
    bip32: {
      private: 0x04358394,
      public: 0x043587cf
    },
    bip44: 1,
    private: 0xef,
    public: 0x58,
    scripthash: 0xbc
  }
}, common)

var regtest = Object.assign({}, {
  hashGenesisBlock: '57939ce0a96bf42965fee5956528a456d0edfb879b8bd699bcbb4786d27b979d',
  port: 11444,
  portRpc: 19443,
  protocol: {
    magic: 0x5aa50ffa
  },
  bech32: 'rmaza',
  seedsDns: [],
  versions: {
    bip32: {
      private: 0x04358394,
      public: 0x043587cf
    },
    bip44: 1,
    private: 0xef,
    public: 0x8c,
    scripthash: 0x13
  }
}, common)

module.exports = {
  main,
  test,
  regtest
}
