/*
  Triangles (TRI)

  Chain parameters read from the source tree rather than guessed:
    src/main.h:75           genesis 7e7a6e4d...
    src/main.cpp:4868       wire magic 70 35 22 05
    src/net_bootstrap.h     P2P 24112, RPC 19112
    src/base58.h:281        address prefix 65
    src/base58.h:282        script prefix 28
    src/base58.h:410        WIF prefix 128+65 = 193
    src/main.cpp:445        signed-message header
    src/main.cpp:59         target spacing 120s

  No Triangles-specific BIP32 version bytes are defined in the source
  (hdwallet.h has a key+chaincode struct with no serialisation prefix), so
  this uses the standard 0x0488B21E / 0x0488ADE4. Dogecoin's coininfo entry
  does exactly the same, so this is an established pattern for a fork that
  never assigned its own. If Triangles later defines distinct bytes, these
  two values change and nothing else does.
*/

var common = {
  name: 'Triangles',
  per1: 1e6,
  unit: 'TRI',
  messagePrefix: '\x18Triangles Signed Message:\n'
}

var main = Object.assign({}, common, {
  hashGenesisBlock: '0x7e7a6e4dd5fe895106fca912dfbacaeaf2a89e76c6a588df8ff96e0e18b96021',
  // nDefaultPort
  port: 24112,
  portRpc: 19112,
  protocol: {
    // pchMessageStart, sent over the wire little-endian
    magic: 0x05223570
  },
  // vSeeds — none are defined in the source today. Left empty rather than
  // invented; add them when DNS seeds exist.
  seedsDns: [],
  // base58Prefixes
  versions: {
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4
    },
    // PUBKEY_ADDRESS = 65, SCRIPT_ADDRESS = 28
    bip44: 2223,
    // No SegWit in the source, so no bip49/84/141 entries.
    private: 0xc1,
    public: 0x41,
    scripthash: 0x1c
  },
  // No bech32 support in the source; omitted rather than set to a fake prefix.
  // PoS chain: target spacing is 120 seconds (main.cpp:59).
  blocktimeSeconds: 120,
  consensus: 'proof-of-stake'
})

module.exports = {
  main: main,
  test: null
}
