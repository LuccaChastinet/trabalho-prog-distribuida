# Cartório Digital

Trabalho de Computação Distribuída. A ideia é registrar um documento na blockchain: o arquivo vai pro IPFS, o CID e o hash ficam salvos num contrato em Solidity, e o autor assina uma mensagem pra provar que é dele.

## O que precisa

- Node.js
- IPFS Desktop aberto
- Hardhat (vem no npm install)

Obs: usei Node 20, por isso o Hardhat ficou na versão 2.28. As mais novas pedem Node 22.

## Como rodar

Primeiro instala as dependências e sobe a rede local (deixa esse terminal aberto):

```
npm install
npm run node
```

Em outro terminal, roda nessa ordem:

```
npm run compile
npm test
npm run deploy
npm run ipfs
npm run interagir
npm run assinar
```

As saídas ficam salvas na pasta `evidencias`. Se reiniciar a rede, tem que rodar de novo a partir do deploy.

## Pastas

- `contracts` - o contrato
- `scripts` - deploy, ipfs, interação e assinatura
- `test` - testes do contrato
- `docs` - o arquivo que vai pro IPFS
- `evidencias` - prints/saídas de cada etapa
