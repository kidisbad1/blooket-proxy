import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/fetch", async (req, res) => {
  const id = req.query.id;
  if (!id) return res.status(400).send("Missing ID");

  try {
    const response = await fetch(`https://fb.blooket.com/c/firebase/id?id=${id}`, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    const text = await response.text();
    res.status(response.status).send(text);
  } catch (err) {
    res.status(500).send("Error fetching data");
  }
});

const port = process.env.PORT || 10000;
app.listen(port, () => console.log(`Proxy running on port ${port}`));
