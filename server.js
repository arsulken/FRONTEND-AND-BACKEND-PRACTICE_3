import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

let users = [
  { id: 1, name: "Петр", age: 16 },
  { id: 2, name: "Иван", age: 18 },
  { id: 3, name: "Дарья", age: 20 },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Главная страница");
});

// CRUD: Users
app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, age } = req.body ?? {};
  if (!name || typeof age !== "number") {
    return res.status(400).json({ error: "Body must contain { name: string, age: number }" });
  }
  const newUser = { id: Date.now(), name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const { name, age } = req.body ?? {};
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;

  res.json(user);
});

app.patch("/users/:id", (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const { name, age } = req.body ?? {};
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const before = users.length;
  users = users.filter((u) => u.id != req.params.id);
  if (users.length === before) return res.status(404).json({ error: "User not found" });
  res.json({ ok: true });
});

// OPTIONAL (необязательно для практики): прокси-эндпоинты на внешние API.
// Можно тестировать внешние API прямо в Postman без этого, но так удобнее, если ключи хранить в .env.
app.get("/external/weather", async (req, res) => {
  const city = req.query.city || "Moscow";
  const key = process.env.OPENWEATHER_KEY;
  if (!key) return res.status(500).json({ error: "OPENWEATHER_KEY is missing in .env" });

  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.set("q", String(city));
  url.searchParams.set("appid", key);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "ru");

  try {
    const r = await fetch(url.toString());
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch OpenWeatherMap", details: String(e) });
  }
});

app.get("/external/rates", async (req, res) => {
  const base = req.query.base || "USD";
  const key = process.env.EXCHANGERATE_KEY;
  if (!key) return res.status(500).json({ error: "EXCHANGERATE_KEY is missing in .env" });

  const url = `https://v6.exchangerate-api.com/v6/${key}/latest/${encodeURIComponent(String(base))}`;

  try {
    const r = await fetch(url);
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch ExchangeRate-API", details: String(e) });
  }
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
