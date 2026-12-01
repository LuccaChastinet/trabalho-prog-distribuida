const fs = require("fs");
const { ethers } = require("hardhat");

async function main() {
  const { endereco } = JSON.parse(fs.readFileSync("evidencias/deploy.json"));
  const { cid, sha256 } = JSON.parse(fs.readFileSync("evidencias/ipfs.json"));

  const contrato = await ethers.getContractAt("RegistroDocumentos", endereco);
  const tx = await contrato.registrar(cid, "0x" + sha256);
  const recibo = await tx.wait();

  const evento = recibo.logs.map((l) => contrato.interface.parseLog(l)).find((e) => e?.name === "DocumentoRegistrado");
  const id = evento.args.id;
  const doc = await contrato.documentos(id);

  console.log("Contrato:     ", endereco);
  console.log("Tx registrar: ", tx.hash);
  console.log("Bloco:        ", recibo.blockNumber, "| status:", recibo.status === 1 ? "sucesso" : "falha", "| gás:", recibo.gasUsed.toString());
  console.log("Evento:        DocumentoRegistrado(id =", id.toString() + ")");
  console.log("Leitura on-chain do documento", id.toString());
  console.log("  cid:        ", doc.cid);
  console.log("  hashArquivo:", doc.hashArquivo);
  console.log("  autor:      ", doc.autor);
  console.log("  timestamp:  ", new Date(Number(doc.timestamp) * 1000).toISOString());
  console.log("Total de documentos:", (await contrato.total()).toString());

  fs.writeFileSync("evidencias/registro.json", JSON.stringify({ id: id.toString(), tx: tx.hash }, null, 2));
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
