const {
  JsonRpcProvider,
  Wallet,
  ContractFactory,
  FeeData,
  ethers,
} = require("ethers");
const fs = require("fs-extra");
require("dotenv").config();

async function main() {
  const wallet = new Wallet(process.env.PRIVATE_KEY);
  const encryptJsonKey = await wallet.encrypt(process.env.PRIVATE_KEY_PASSWORD);
  fs.writeFileSync("./.encryptedKey.json", encryptJsonKey);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error), process.exit(1);
  });
