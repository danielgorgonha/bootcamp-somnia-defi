const hre = require("hardhat");

async function main() {
  console.log("🚀 Iniciando deploy do HelloSomnia...");
  
  // Obter o contrato factory
  const HelloSomnia = await hre.ethers.getContractFactory("HelloSomnia");
  
  // Deploy do contrato
  console.log("📝 Deployando contrato...");
  const hello = await HelloSomnia.deploy("Hello Somnia DeFi Bootcamp!");
  
  // Aguardar deploy
  await hello.deployed();
  
  console.log("✅ HelloSomnia deployed to:", hello.address);
  console.log("🌐 Network:", hre.network.name);
  console.log("📋 Message:", await hello.getMessage());
  console.log("👤 Owner:", await hello.owner());
  console.log("🔢 Message Count:", await hello.messageCount());
  
  // Verificar se o contrato foi deployado corretamente
  const message = await hello.getMessage();
  const owner = await hello.owner();
  const messageCount = await hello.messageCount();
  
  console.log("\n📊 Informações do Contrato:");
  console.log("================================");
  console.log(`Endereço: ${hello.address}`);
  console.log(`Mensagem: ${message}`);
  console.log(`Owner: ${owner}`);
  console.log(`Contador: ${messageCount}`);
  console.log("================================");
  
  // Salvar informações do deploy
  const deployInfo = {
    contract: "HelloSomnia",
    address: hello.address,
    network: hre.network.name,
    message: message,
    owner: owner,
    messageCount: messageCount.toString(),
    deployer: (await hre.ethers.getSigners())[0].address,
    timestamp: new Date().toISOString()
  };
  
  console.log("\n💾 Informações salvas para verificação:");
  console.log(JSON.stringify(deployInfo, null, 2));
  
  return hello;
}

// Executar deploy
main()
  .then(() => {
    console.log("\n🎉 Deploy concluído com sucesso!");
    console.log("🔍 Para verificar o contrato, execute:");
    console.log(`npx hardhat verify --network ${hre.network.name} ENDERECO_DO_CONTRATO "Hello Somnia DeFi Bootcamp!"`);
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Erro no deploy:", error);
    process.exit(1);
  });
