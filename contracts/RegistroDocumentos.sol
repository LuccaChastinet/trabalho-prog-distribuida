// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract RegistroDocumentos {
    struct Documento {
        string cid;
        bytes32 hashArquivo;
        address autor;
        uint256 timestamp;
    }

    Documento[] public documentos;
    mapping(bytes32 => bool) public hashRegistrado;

    event DocumentoRegistrado(uint256 indexed id, address indexed autor, string cid, bytes32 hashArquivo);

    function registrar(string calldata cid, bytes32 hashArquivo) external returns (uint256 id) {
        require(bytes(cid).length > 0, "CID vazio");
        require(!hashRegistrado[hashArquivo], "Documento ja registrado");

        hashRegistrado[hashArquivo] = true;
        documentos.push(Documento(cid, hashArquivo, msg.sender, block.timestamp));
        id = documentos.length - 1;
        emit DocumentoRegistrado(id, msg.sender, cid, hashArquivo);
    }

    function total() external view returns (uint256) {
        return documentos.length;
    }
}
