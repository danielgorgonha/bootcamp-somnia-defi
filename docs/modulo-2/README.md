# 📚 MÓDULO 2 — Ferramentas de Dev com Hardhat

> **Professor AI**: Agora vamos configurar seu ambiente de desenvolvimento!

## 🎯 Objetivos do Módulo

- ✅ Instalar e configurar Hardhat
- ✅ Configurar rede Somnia no Hardhat
- ✅ Criar e compilar smart contracts
- ✅ Deploy de contratos na testnet
- ✅ Verificar contratos no explorer
- ✅ Configurar variáveis de ambiente

## 🛠️ 1. Setup do Ambiente

### 1.1 Pré-requisitos

- ✅ Node.js (versão 16+)
- ✅ npm ou yarn
- ✅ MetaMask configurado (Módulo 1)
- ✅ STT na carteira (Módulo 1)

### 1.2 Instalar Hardhat

```bash
# Criar projeto
mkdir somnia-defi-project
cd somnia-defi-project

# Inicializar npm
npm init -y

# Instalar Hardhat
npm install --save-dev hardhat

# Inicializar Hardhat
npx hardhat init
```

**Selecione**: "Create a JavaScript project"

### 1.3 Dependências Adicionais

```bash
npm install --save-dev @nomicfoundation/hardhat-toolbox
npm install --save-dev dotenv
npm install --save-dev @openzeppelin/contracts
```

## ⚙️ 2. Configuração Hardhat

### 2.1 hardhat.config.js

```javascript
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.19",
  networks: {
    somnia: {
      url: "https://dream-rpc.somnia.network",
      chainId: 50312,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  etherscan: {
    apiKey: {
      somnia: "not-needed"
    },
    customChains: [
      {
        network: "somnia",
        chainId: 50312,
        urls: {
          apiURL: "https://shannon-explorer.somnia.network/api",
          browserURL: "https://shannon-explorer.somnia.network"
        }
      }
    ]
  }
};
```

### 2.2 .env (criar arquivo)

```env
PRIVATE_KEY=sua_chave_privada_aqui
```

> **⚠️ IMPORTANTE**: Nunca commite o arquivo .env!

### 2.3 .gitignore

```
node_modules
.env
coverage
coverage.json
typechain
typechain-types

# Hardhat files
cache
artifacts
cache-ts
typechain-types

# IDE
.vscode
.idea
```

## 📝 3. Primeiro Smart Contract

### 3.1 contracts/HelloSomnia.sol

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract HelloSomnia {
    string public message;
    address public owner;
    
    event MessageUpdated(string newMessage, address updater);
    
    constructor(string memory _message) {
        message = _message;
        owner = msg.sender;
    }
    
    function updateMessage(string memory _newMessage) public {
        require(msg.sender == owner, "Only owner can update message");
        message = _newMessage;
        emit MessageUpdated(_newMessage, msg.sender);
    }
    
    function getMessage() public view returns (string memory) {
        return message;
    }
}
```

### 3.2 Compilar Contrato

```bash
npx hardhat compile
```

## 🚀 4. Deploy Script

### 4.1 scripts/deploy.js

```javascript
const hre = require("hardhat");

async function main() {
  const HelloSomnia = await hre.ethers.getContractFactory("HelloSomnia");
  const hello = await HelloSomnia.deploy("Hello Somnia DeFi!");
  
  await hello.deployed();
  
  console.log("HelloSomnia deployed to:", hello.address);
  console.log("Network:", hre.network.name);
  console.log("Message:", await hello.getMessage());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### 4.2 Deploy na Testnet

```bash
npx hardhat run scripts/deploy.js --network somnia
```

## 🔍 5. Verificação no Explorer

### 5.1 Verificar Contrato

```bash
npx hardhat verify --network somnia ENDERECO_DO_CONTRATO "Hello Somnia DeFi!"
```

### 5.2 Verificar Manualmente

1. Acesse: [shannon-explorer.somnia.network](https://shannon-explorer.somnia.network)
2. Cole o endereço do contrato
3. Verifique se aparece como "Contract"

## 📋 6. Entregas Obrigatórias

### ✅ Checklist

- [ ] Projeto Hardhat configurado
- [ ] Contrato HelloSomnia criado e compilado
- [ ] Deploy realizado na testnet
- [ ] Contrato verificado no explorer
- [ ] Screenshot do explorer com contrato
- [ ] Código fonte no GitHub

### 📤 Template de Evidências

Crie `docs/modulo-2/evidencias.md`:

```markdown
# Evidências Módulo 2 - [Seu Nome]

## Endereço do Contrato
0x...

## TX Hash do Deploy
0x...

## Link Explorer
https://shannon-explorer.somnia.network/address/0x...

## Screenshot
[Inserir screenshot do contrato verificado]

## Comandos Executados
```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network somnia
npx hardhat verify --network somnia 0x... "Hello Somnia DeFi!"
```
```

## 🧠 7. Mini-Quiz

1. **Por que usamos .env para chaves privadas?**
2. **Qual comando compila os contratos?**
3. **Como verificamos um contrato no explorer?**

## 🎯 8. Próximo Passo

- ✅ Módulo 3: Smart Contracts DeFi (Token, DEX básico)
- ✅ Módulo 4: Testes automatizados
- ✅ Módulo 5: Frontend integration

---

## 📚 Recursos

- [Hardhat Docs](https://hardhat.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Solidity Docs](https://docs.soliditylang.org/)

---

**🚀 Ambiente configurado! Pronto para desenvolver DeFi!**
