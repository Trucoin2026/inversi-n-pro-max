
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// Configuración pública para conectar Supabase
app.get("/api/config", (req, res) => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(503).json({
      error: "La conexión con Supabase no está configurada."
    });
  }

  res.json({
    supabaseUrl: url,
    supabaseKey: key
  });
});

// Estado del servidor
app.get("/api/estado", (req, res) => {
  res.json({
    nombre: "INVERSIÓN PRO MAX",
    estado: "Servidor funcionando",
    moneda: "USDT",
    modo: "DEMO",
    autenticacion: "Supabase"
  });
});

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    "INVERSIÓN PRO MAX funcionando en puerto " + PORT
  );
});
