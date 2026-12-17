const todos = [
  {
    id: "1",
    userId: 15,
    title: "Реалізувати CRUD-маршрути на Express.js",
    description: "Підключити express.json() та створити обробники GET, POST, PUT, DELETE",
    tag: "Навчання",
    deadline: "2026-12-20",
    createdAt: 1796240000,
    isDone: false
  },
  {
    id: "2",
    userId: 15,
    title: "Додати документацію Swagger / OpenAPI 3.0",
    description: "Налаштувати swagger-jsdoc і перевірити маршрути на /api-docs",
    tag: "Практика",
    deadline: "2026-12-24",
    createdAt: 1796240600,
    isDone: false
  }
];

module.exports = { todos };
