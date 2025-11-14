module.exports = {
  networks: {
    ganache: {
      host: "127.0.0.1",
      port: 7545,
      network_id: "*", // Match any network id
      gas: 6721975,
      gasPrice: 20000000000,
    },
    development: {
      host: "127.0.0.1",
      port: 7545,
      network_id: "*", // Match any network id
    }
  },

  compilers: {
    solc: {
      version: "0.8.20", // Fetch exact version from solc-bin
      settings: {
        optimizer: {
          enabled: false,
          runs: 200
        }
      }
    }
  }
};

