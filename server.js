const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Servir os arquivos da pasta public
app.use(express.static(path.join(__dirname, "public")));

// Iniciar o servidor
app.listen(PORT, () => {
    console.log("====================================");
    console.log("🚀 ZK7 VIVE iniciado com sucesso!");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("====================================");
});