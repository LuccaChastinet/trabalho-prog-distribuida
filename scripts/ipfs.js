const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const API = process.env.IPFS_API || "http://127.0.0.1:5001/api/v0";
const arquivo = process.argv[2] || "docs/contrato-exemplo.txt";
const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

async function main() {
  const original = fs.readFileSync(arquivo);

  const form = new FormData();
  form.append("file", new Blob([original]), path.basename(arquivo));
  const resp = await fetch(`${API}/add?cid-version=1&pin=true`, { method: "POST", body: form });
  if (!resp.ok) throw new Error(`Falha no upload: ${resp.status} ${await resp.text()}`);
  const { Hash: cid } = await resp.json();

  const down = await fetch(`${API}/cat?arg=${cid}`, { method: "POST" });
  if (!down.ok) throw new Error(`Falha no download: ${down.status} ${await down.text()}`);
  const baixado = Buffer.from(await down.arrayBuffer());
  const destino = `evidencias/baixado-${path.basename(arquivo)}`;
  fs.writeFileSync(destino, baixado);

  const hOrig = sha256(original);
  const hBaix = sha256(baixado);
  console.log("Arquivo enviado: ", arquivo, `(${original.length} bytes)`);
  console.log("CID gerado:      ", cid);
  console.log("Arquivo baixado: ", destino, `(${baixado.length} bytes)`);
  console.log("SHA-256 original:", hOrig);
  console.log("SHA-256 baixado: ", hBaix);
  console.log("Integridade:     ", hOrig === hBaix ? "OK - conteúdo idêntico" : "FALHOU");

  fs.writeFileSync("evidencias/ipfs.json", JSON.stringify({ arquivo, cid, sha256: hOrig }, null, 2));
  if (hOrig !== hBaix) process.exitCode = 1;
}

main().catch((e) => { console.error(e.message); process.exitCode = 1; });
