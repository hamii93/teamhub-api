import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import test from "node:test";
import { login, register } from "./auth.service.js";

test("register creates a user for valid input", async () => {
  const repository = {
    findByEmail: async () => null,
    create: async (data: { name: string; email: string; passwordHash: string }) => ({
      id: 1,
      name: data.name,
      email: data.email,
      passwordHash: data.passwordHash,
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
  };

  const result = await register(
    {
      name: "Alice",
      email: "alice@example.com",
      password: "securepassword",
    },
    repository,
  );

  const user = result.user as { email: string; name: string };

  assert.equal(user.email, "alice@example.com");
  assert.equal(user.name, "Alice");
  assert.notEqual(user.email, "");
});

test("register rejects invalid email input", async () => {
  await assert.rejects(
    () =>
      register({
        name: "Alice",
        email: "not-an-email",
        password: "securepassword",
      }),
    /valid email/i,
  );
});

test("login succeeds for the correct credentials", async () => {
  const passwordHash = await bcrypt.hash("securepassword", 10);
  const repository = {
    findByEmail: async () => ({
      id: 1,
      name: "Alice",
      email: "alice@example.com",
      passwordHash,
    }),
    create: async () => null,
  };

  const result = await login(
    {
      email: "alice@example.com",
      password: "securepassword",
    },
    repository,
  );

  assert.equal(result.message, "Login successful");
  assert.equal(result.user.email, "alice@example.com");
});
