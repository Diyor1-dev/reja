console.log("Web serverni boshlash");

// Kerakli modullarni chaqirib olamiz
const express = require("express"); // external module (npm orqali o'rnatdik)
const http = require("http"); // core module (Node ichida bor)

const app = express(); // express ilovamizni yaratdik

// 1: Kirish code
// Bu yerda middleware'lar turadi: har bir so'rov route'ga yetguncha shulardan o'tadi
app.use(express.static("public")); // public papkadagi fayllarni (css, rasm) brauzerga ochib beradi
app.use(express.json()); // JSON ko'rinishida kelgan ma'lumotni o'qiydi
app.use(express.urlencoded({ extended: true })); // formadan (POST) kelgan ma'lumotni o'qiydi

// 2: Session code
// Hozircha bo'sh, keyingi darslarda login uchun ishlatamiz

// 3: Views code
app.set("views", "views"); // ejs fayllar "views" papkasida turadi
app.set("view engine", "ejs"); // sahifalarni ejs orqali chiqaramiz

// 4: Routing code
const items = []; // hozircha baza o'rniga massiv, server o'chsa tozalanib ketadi

// Bosh sahifa: harid.ejs ni ochadi va unga items ro'yxatini beradi
app.get("/", function (req, res) {
  res.render("harid", { items: items });
});

// Formadan yangi xarid kelganda shu ishlaydi
app.post("/create-item", function (req, res) {
  console.log("Kelgan ma'lumot:", req.body); // formadan nima kelganini terminalda ko'ramiz
  const item = req.body.item; // inputdagi name="item" qiymatini olamiz

  if (item && item.trim() !== "") {
    items.push(item.trim()); // bo'sh bo'lmasa massivga qo'shamiz
  }

  res.redirect("/"); // qaytadan bosh sahifaga yuboramiz
});

// Oddiy test route'lar
app.get("/hello", function (req, res) {
  res.send(`<h1>Hello World</h1>`);
});

app.get("/gift", function (req, res) {
  res.send(`<h1>Siz sovg'alar sahifasidasiz</h1>`);
});

// Serverni yaratib, portga ulaymiz
const server = http.createServer(app);
const PORT = 3000;

server.listen(PORT, function () {
  console.log(`Server ${PORT}-portda ishlayapti: http://localhost:${PORT}`);
});