// console.log("Jack MA maslahatlari");
// const list = [
//   "yaxshi talaba boling", //0-20
//   "togri boshliq tanlang va koproq xato qiling", //20-30
//   "uzingizni ishlaringizni boshlang", //30-40
//   "siz kuchli bolgan narsalarni qiling", //40-50
//   "yoshlarga investitsiya qiling ", // 50-60
//   "endi dam oling, foydasi yoq endi", //60
// ];

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });

// console.log("passed here 1");

//Asychronus function==============================================

// console.log("Jack MA maslahatlari");
// const list = [
//   "yaxshi talaba boling", //0-20
//   "togri boshliq tanlang va koproq xato qiling", //20-30
//   "uzingizni ishlaringizni boshlang", //30-40
//   "siz kuchli bolgan narsalarni qiling", //40-50
//   "yoshlarga investitsiya qiling ", // 50-60
//   "endi dam oling, foydasi yoq endi", //60
// ];

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 1000);
//     });
//   }
// }

//then/catch
// console.log("passed here 0");
// maslahatBering(65)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROE:", err);
//   });
// console.log("passed here 1");

// async function run() {
//   let javob = await maslahatBering(20);
//   console.log(javob);
//   javob = await maslahatBering(31);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();

//MIT Task
// function countLetter(a, b) {
//   let count = 0;
//   for (let i = 0; i < b.length; i++) {
//     if (b[i] === a) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countLetter("e", "engineer"));

// MIT task B

// function countDigits(str) {
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("ad2a54y79we434t0sfgb9"));

// MIT C Taask

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   vaqt() {
//     const now = new Date();
//     const soat = String(now.getHours()).padStart(2, "0");
//     const daqiqa = String(now.getMinutes()).padStart(2, "0");
//     return `${soat}:${daqiqa}`;
//   }

//   qoldiq() {
//     const xabar = `Hozir ${this.vaqt()}da ${this.non}ta non, ${this.lagmon}ta lag'mon va ${this.cola}ta cola mavjud!`;
//     console.log(xabar);
//     return xabar;
//   }

//   sotish(mahsulot, soni) {
//     if (this[mahsulot] === undefined) {
//       console.log(`${this.vaqt()}: "${mahsulot}" degan mahsulot yo'q`);
//       return;
//     }
//     if (this[mahsulot] < soni) {
//       console.log(
//         `${this.vaqt()}: Yetarli ${mahsulot} yo'q (bor: ${this[mahsulot]}ta)`,
//       );
//       return;
//     }
//     this[mahsulot] -= soni;
//     console.log(`${this.vaqt()}da ${soni}ta ${mahsulot} sotildi`);
//   }

//   qabul(mahsulot, soni) {
//     if (this[mahsulot] === undefined) {
//       console.log(`${this.vaqt()}: "${mahsulot}" degan mahsulot yo'q`);
//       return;
//     }
//     this[mahsulot] += soni;
//     console.log(`${this.vaqt()}da ${soni}ta ${mahsulot} qabul qilindi`);
//   }
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();

//MIT task D

// function checkContent(a, b) {
//   return a.split("").sort().join("") === b.split("").sort().join("");
// }

// console.log(checkContent("mitgroup", "gmtiprou"));
// console.log(checkContent("salom", "molas"));

// MIT task F

// function findDoublers(text) {
//   for (let i = 0; i < text.length; i++) {
//     for (let j = i + 1; j < text.length; j++) {
//       if (text[i] === text[j]) {
//         return true;
//       }
//     }
//   }
//   return false;
// }

// console.log(findDoublers("hello"));
// console.log(findDoublers("world"));

// MIT task G
function unliSoni(matn) {
  const unlilar = "aeiou";
  let soni = 0;

  for (const harf of matn.toLowerCase()) {
    if (unlilar.includes(harf)) {
      soni++;
    }
  }
  return soni;
}

console.log(unliSoni("string"));
console.log(unliSoni("andijon"));
console.log(unliSoni("busan"));
console.log(unliSoni("Mashshaaqqat"));
