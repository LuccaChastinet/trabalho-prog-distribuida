const fs = require("fs");
const { ethers, network } = require("hardhat");

async function main() {
  const [conta] = await ethers.getSigners();
  const contrato = await ethers.deployContract("RegistroDocumentos");
  await contrato.waitForDeployment();

  const endereco = await contrato.getAddress();
  const tx = contrato.deploymentTransaction();
  console.log("Rede:              ", network.name);
  console.log("Conta implantadora:", conta.address);
  console.log("Tx de deploy:      ", tx.hash);
  console.log("Endereço contrato: ", endereco);

  fs.writeFileSync("evidencias/deploy.json", JSON.stringify({ rede: network.name, endereco, tx: tx.hash }, null, 2));
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
