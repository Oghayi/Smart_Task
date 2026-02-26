const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const User = require("../src/models/user.model");
const Task = require("../src/models/task.model");

let token;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const userRes = await request(app).post("/api/auth/register").send({
    name: "Task User",
    email: "task@mail.com",
    password: "123456",
  });

  token = userRes.body.token;
});

afterAll(async () => {
  await User.deleteMany();
  await Task.deleteMany();
  await mongoose.connection.close();
});

describe("Task API", () => {
  it("should create task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Task",
        description: "Testing",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Task");
  });

  it("should get tasks", async () => {
    const res = await request(app)
      .get("/api/tasks")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });
});