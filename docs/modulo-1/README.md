# 📚 MÓDULO 1 — Fundamentos da Somnia

> **Professor AI**: Vamos começar sua jornada no desenvolvimento DeFi na Somnia!

## 🎯 Objetivos do Módulo

- ✅ Entender o que é a Somnia e sua compatibilidade EVM
- ✅ Configurar a testnet Shannon no MetaMask
- ✅ Obter tokens STT da faucet
- ✅ Fazer sua primeira transação on-chain
- ✅ Verificar transações no explorer
- ✅ Documentar seu progresso no GitHub

## 🚀 1. O que você precisa entender (rápido e direto)

### Somnia = L1 EVM-compatible
- **Compatibilidade EVM**: Você usa as mesmas ferramentas do ecossistema Ethereum
- **Ferramentas**: MetaMask, Hardhat/Foundry, Ethers/Viem
- **Documentação**: [docs.somnia.network](https://docs.somnia.network)

### Testnet "Shannon"
- **Token nativo**: STT (Somnia Test Token)
- **Rede**: Shannon Testnet
- **RPC**: https://dream-rpc.somnia.network
- **Chain ID**: 50312
- **Explorer**: https://shannon-explorer.somnia.network

## ⚙️ 2. Setup — Passo a passo guiado

### 2.1 Adicionar a Somnia Testnet ao MetaMask

1. **Abra o MetaMask** → Adicionar rede → Adicionar manualmente
2. **Preencha os dados**:

```
Nome da Rede: Somnia Testnet (Shannon)
RPC URL: https://dream-rpc.somnia.network
Chain ID: 50312
Símbolo: STT
Block Explorer: https://shannon-explorer.somnia.network/
```

3. **Salvar** ✅

> **💡 Dica**: Use o botão "Add network" na página da testnet para configuração automática

### 2.2 Pegar tokens de teste (STT)

**Opção 1 - Faucet Oficial** (pode dar erro "Bot Detected"):
- Acesse: [testnet.somnia.network](https://testnet.somnia.network)
- Clique em "Get Test Tokens"
- Se der erro "Bot Detected", use as opções abaixo

**Opção 2 - Conectar conta social**:
- Acesse: [Somnia Quest Platform](https://quest.somnia.network)
- Conecte sua carteira MetaMask
- Faça login com Twitter/Discord
- Volte para a faucet oficial

**Opção 3 - Thirdweb Faucet**:
- Acesse: [thirdweb.com](https://thirdweb.com)
- Procure pela faucet da Somnia
- Solicite tokens

**Opção 4 - Ter fundos em outras redes**:
Se você tem tokens em: Ethereum, Polygon, Arbitrum, Optimism, Base ou BSC
- O sistema reconhecerá seu endereço como "humano"
- Tente a faucet oficial novamente

### 2.3 Fazer uma transação on-chain

1. **Selecione a rede**: "Somnia Testnet" no MetaMask
2. **Clique em Enviar** → envie um pequeno valor (ex.: 0.001 STT) para:
   - Uma segunda carteira sua, OU
   - O mesmo endereço (auto-transferência)
3. **Copie o TX hash** exibido

### 2.4 Verificar no explorer

1. **Abra o Shannon Explorer**: [shannon-explorer.somnia.network](https://shannon-explorer.somnia.network)
2. **Cole o TX hash** para ver o status/recibo
3. **Alternativa**: Use o SocialScan (explorer alternativo)

## 📋 3. Entregas obrigatórias

### ✅ Checklist de evidências

Quando concluir, você deve ter:

- [ ] **Endereço Somnia** (0x...)
- [ ] **TX hash** da transação de teste
- [ ] **Screenshot** do MetaMask mostrando:
  - Rede Somnia adicionada
  - Saldo STT (pode ocultar parte do endereço)
- [ ] **Link do explorer** com a transação aberta

### 📤 Como enviar

Crie um arquivo `modulo-1-evidencias.md` na pasta `docs/modulo-1/` com:

```markdown
# Evidências Módulo 1 - [Seu Nome]

## Endereço Somnia
0x...

## TX Hash da Transação
0x...

## Screenshot MetaMask
[Inserir screenshot aqui]

## Link Explorer
https://shannon-explorer.somnia.network/tx/0x...

## Respostas do Mini-Quiz
1. [Sua resposta]
2. [Sua resposta]  
3. [Sua resposta]
```

## 🎯 4. Rubrica de correção

### ✅ O que será validado

- [ ] Rede configurada com Chain ID 50312 e RPC corretos
- [ ] Faucet creditou STT e transação confirmada no explorer
- [ ] Boas práticas: seed NUNCA compartilhada
- [ ] Screenshots sem dados sensíveis

## 🔧 5. Erros comuns & soluções

### ❌ "Nonce muito alto/baixo"
**Solução**: Troque de conta, aguarde alguns segundos e tente novamente

### ❌ Falha ao adicionar rede
**Solução**: Confira Chain ID 50312 e URL exata do RPC

### ❌ Faucet negando / "Bot Detected"
**Solução**: 
1. Conecte conta social em [quest.somnia.network](https://quest.somnia.network)
2. Ou use a faucet da Thirdweb
3. Ou tenha fundos em outras redes (ETH, Polygon, etc.)

### ❌ TX não aparece no explorer
**Solução**: Confirme se está no explorer correto (Shannon) e hash completo

## 🧠 6. Mini-quiz (checagem de entendimento)

### Perguntas:

1. **Por que a compatibilidade EVM importa para seu dApp?**
   - [ ] Permite usar ferramentas familiares do Ethereum
   - [ ] Facilita a migração de contratos existentes
   - [ ] Reduz a curva de aprendizado
   - [ ] Todas as alternativas acima

2. **Qual é o token nativo da testnet da Somnia?**
   - [ ] ETH
   - [ ] STT ✅
   - [ ] SOM
   - [ ] SHN

3. **Onde você valida o status da sua transação?**
   - [ ] Apenas no MetaMask
   - [ ] Apenas no explorer
   - [ ] No explorer e no MetaMask ✅
   - [ ] Em nenhum lugar

**Envie suas respostas junto com as evidências!**

## 📱 7. Template para LinkedIn

### Título
```
Módulo 1 do Bootcamp Somnia DeFi concluído! 🚀
```

### Texto
```
Hoje configurei a Somnia Testnet (Shannon) no MetaMask, usei a faucet para obter STT e fiz minha primeira transação on-chain ✅

Próximo passo: preparar o ambiente de dev e implantar meu primeiro smart contract.

#Somnia #DeFi #Web3 #Blockchain #EVM #Bootcamp #BuildingInPublic
```

### Anexo
- Screenshot do explorer com TX confirmado (oculte dados sensíveis)

> **💡 Dica**: Aguarde a revisão do professor antes de publicar!

## 🎯 8. Próximo passo

1. **Complete todas as entregas** deste módulo
2. **Envie as evidências** para correção
3. **Aguarde feedback** do professor
4. **Publique no LinkedIn** após aprovação
5. **Liberação do Módulo 2**: Ferramentas de Dev com Hardhat

---

## 📚 Recursos Adicionais

- [Documentação Oficial Somnia](https://docs.somnia.network)
- [Testnet Shannon](https://testnet.somnia.network)
- [Explorer Shannon](https://shannon-explorer.somnia.network)
- [Faucet STT](https://testnet.somnia.network)

## 🆘 Suporte

Se encontrar problemas:
1. Verifique a seção "Erros comuns"
2. Consulte a documentação oficial
3. Entre em contato com o professor

---

**🎉 Parabéns por começar sua jornada DeFi na Somnia!**
