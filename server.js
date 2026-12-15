
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/estado", (req, res) => {
  res.json({
    nombre: "INVERSIÓN PRO MAX",
    estado: "Servidor funcionando",
    moneda: "USDT",
    modo: "DEMO"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("INVERSIÓN PRO MAX funcionando en puerto " + PORT);
});
