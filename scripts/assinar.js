const fs = require("fs");
const { ethers } = require("hardhat");

async function main() {
  const [autor, outro] = await ethers.getSigners();
  const { endereco } = JSON.parse(fs.readFileSync("evidencias/deploy.json"));
  const { cid, sha256 } = JSON.parse(fs.readFileSync("evidencias/ipfs.json"));
  const { id } = JSON.parse(fs.readFileSync("evidencias/registro.json"));

  const mensagem = `Declaro ser autor do documento ${id} | CID ${cid} | SHA-256 ${sha256}`;

  const assinatura = await autor.signMessage(mensagem);

  const recuperado = ethers.verifyMessage(mensagem, assinatura);
  const doc = await (await ethers.getContractAt("RegistroDocumentos", endereco)).documentos(id);

  console.log("Mensagem:          ", mensagem);
  console.log("Assinante:         ", autor.address);
  console.log("Assinatura:        ", assinatura);
  console.log("Endereço recuperado:", recuperado);
  console.log("Autor on-chain:    ", doc.autor);
  console.log("Autoria comprovada:", recuperado === autor.address && recuperado === doc.autor ? "SIM" : "NÃO");

  const adulterada = ethers.verifyMessage(mensagem.replace(sha256, "0".repeat(64)), assinatura);
  const deOutro = ethers.verifyMessage(mensagem, await outro.signMessage(mensagem));
  console.log("Mensagem adulterada -> recupera", adulterada, adulterada === doc.autor ? "(ACEITA - ERRO)" : "(rejeitada)");
  console.log("Assinada por outra conta -> recupera", deOutro, deOutro === doc.autor ? "(ACEITA - ERRO)" : "(rejeitada)");

  fs.writeFileSync("evidencias/assinatura.json", JSON.stringify({ mensagem, assinante: autor.address, assinatura }, null, 2));
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
