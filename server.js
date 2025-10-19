import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

// Root check (optional)
app.get("/", (req, res) => {
  res.send("✅ Blooket Proxy is running!");
});

// Actual proxy endpoint
app.get("/proxy", async (req, res) => {
  const { id } = req.query;

  if (!id) return res.status(400).send("Missing id parameter");

  try {
    const targetUrl = `https://fb.blooket.com/c/firebase/id?id=${id}`;
    const response = await fetch(targetUrl);
    const text = await response.text();
    res.status(200).send(text);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).send("Proxy failed");
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`✅ Proxy server running on port ${PORT}`));
