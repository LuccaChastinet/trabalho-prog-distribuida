const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("RegistroDocumentos", () => {
  const cid = "bafkreiexemplo";
  const hash = ethers.sha256(ethers.toUtf8Bytes("conteudo"));

  it("registra CID, hash e autor e emite evento", async () => {
    const [autor] = await ethers.getSigners();
    const c = await ethers.deployContract("RegistroDocumentos");
    await expect(c.registrar(cid, hash)).to.emit(c, "DocumentoRegistrado").withArgs(0, autor.address, cid, hash);
    const d = await c.documentos(0);
    expect([d.cid, d.hashArquivo, d.autor]).to.deep.equal([cid, hash, autor.address]);
    expect(await c.total()).to.equal(1);
  });

  it("rejeita CID vazio e hash duplicado", async () => {
    const c = await ethers.deployContract("RegistroDocumentos");
    await expect(c.registrar("", hash)).to.be.revertedWith("CID vazio");
    await c.registrar(cid, hash);
    await expect(c.registrar(cid, hash)).to.be.revertedWith("Documento ja registrado");
  });
});
