const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const comments = [];

app.use(express.urlencoded({ extended: true }));

// ---------- Главная страница ----------
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ru">
    <head><meta charset="utf-8"><title>Web8 XSS</title></head>
    <body>
      <h1>Демонстрация XSS</h1>
      <ul>
        <li><a href="/reflected">Reflected XSS (поиск)</a></li>
        <li><a href="/stored">Stored XSS (гостевая книга)</a></li>
      </ul>
    </body>
    </html>
  `);
});

// ---------- Reflected XSS ----------
app.get("/reflected", (req, res) => {
  const q = req.query.q || "";
  res.send(`
    <!DOCTYPE html>
    <html lang="ru">
    <head><meta charset="utf-8"><title>Reflected XSS</title></head>
    <body>
      <h1>Поиск</h1>
      <form method="GET" action="/reflected">
        <input type="text" name="q" placeholder="Введите запрос">
        <button type="submit">Искать</button>
      </form>
      <p>Вы искали: ${q}</p>
      <a href="/">На главную</a>
    </body>
    </html>
  `);
});

// ---------- Stored XSS ----------
app.get("/stored", (req, res) => {
  const list = comments.map((c) => `<li>${c}</li>`).join("");
  res.send(`
    <!DOCTYPE html>
    <html lang="ru">
    <head><meta charset="utf-8"><title>Stored XSS</title></head>
    <body>
      <h1>Гостевая книга</h1>
      <form method="POST" action="/stored">
        <input type="text" name="comment" placeholder="Ваш комментарий">
        <button type="submit">Отправить</button>
      </form>
      <h2>Комментарии:</h2>
      <ul>${list}</ul>
      <a href="/">На главную</a>
    </body>
    </html>
  `);
});

app.post("/stored", (req, res) => {
  const comment = req.body.comment || "";
  comments.push(comment);
  res.redirect("/stored");
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});