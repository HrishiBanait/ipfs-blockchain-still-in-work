const ImageStorage = artifacts.require("ImageStorage");

module.exports = function (deployer) {
  deployer.deploy(ImageStorage);
};

