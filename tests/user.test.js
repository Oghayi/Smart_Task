const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");
const User = require("../models/user.model");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await User.deleteMany();
  await mongoose.connection.close();
});

describe("Auth API", () => {
  it("should register user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@mail.com",
      password: "123456",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.user.email).toBe("test@mail.com");
  });

  it("should login user", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "test@mail.com",
      password: "123456",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});