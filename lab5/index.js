import { Product } from "./models/Product.js";
import { Customer } from "./models/Customer.js";
import { Order } from "./models/Order.js";
import { Course } from "./models/Course.js";
import { Teacher } from "./models/Teacher.js";
import { Student } from "./models/Student.js";

// Варіант 2: Онлайн-магазин
const consoleDevice = new Product("Консоль Steam Deck OLED 512GB", 26800, "Ігрові пристрої");
const headphones = new Product("Навушники Sony WH-1000XM5", 13400, "Аудіо");
const keyboard = new Product("Клавіатура Keychron Q1 Pro", 8200, "Периферія");

const buyer = new Customer("Василь Мушинський", "v.mushynskyi@itcollege.lviv.ua");
const ordA = new Order(501, [consoleDevice, headphones]);
const ordB = new Order(502, [keyboard]);

buyer.addOrder(ordA);
buyer.addOrder(ordB);

console.log("=== Варіант 2: Онлайн-магазин ===");
console.log(consoleDevice.getInfo());
console.log(headphones.getInfo());
console.log(keyboard.getInfo());
console.log(buyer.getInfo());
console.log(buyer.viewOrders());

// Варіант 1: Система управління курсами
const teacher = new Teacher("Олег Романович", 38);
const webCourse = new Course("Web-програмування");
const devopsCourse = new Course("Основи DevOps та Linux");

teacher.addCourse(webCourse);
teacher.addCourse(devopsCourse);

const st1 = new Student("Василь Мушинський", 19);
const st2 = new Student("Назар Гриценко", 19);

st1.enrollCourse(webCourse);
st1.enrollCourse(devopsCourse);
st2.enrollCourse(webCourse);

console.log("\n=== Варіант 1: Система управління курсами ===");
console.log(teacher.getInfo());
console.log(st1.getInfo());
console.log(st2.getInfo());
console.log(webCourse.getInfo());
console.log(devopsCourse.getInfo());

if (typeof document !== "undefined") {
  const sOut = document.getElementById("store-out");
  if (sOut) {
    sOut.textContent = [
      "Каталог товарів:",
      `  • ${consoleDevice.getInfo()}`,
      `  • ${headphones.getInfo()}`,
      `  • ${keyboard.getInfo()}`,
      "",
      `Покупець: ${buyer.getInfo()}`,
      "",
      "Замовлення:",
      buyer.viewOrders()
    ].join("\n");
  }

  const cOut = document.getElementById("courses-out");
  if (cOut) {
    cOut.textContent = [
      teacher.getInfo(),
      "",
      "Студенти:",
      `  • ${st1.getInfo()}`,
      `  • ${st2.getInfo()}`,
      "",
      "Стан курсів:",
      `  • ${webCourse.getInfo()}`,
      `  • ${devopsCourse.getInfo()}`
    ].join("\n");
  }
}
