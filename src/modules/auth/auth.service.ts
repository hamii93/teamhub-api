import bcrypt from "bcryptjs";
import { AppError } from "../../middlewares/error-handler.js";
import { loginSchema, registerSchema, type LoginInput, type RegisterInput } from "./auth.schema.js";

export type UserRepository = {
  findByEmail: (email: string) => Promise<unknown | null>;
  create: (data: { name: string; email: string; passwordHash: string }) => Promise<unknown>;
};

export const register = async (
  input: RegisterInput,
  repository: UserRepository = {
    findByEmail: async () => null,
    create: async (data) => data,
  },
) => {
  const parsed = registerSchema.parse(input);

  const existingUser = await repository.findByEmail(parsed.email);
  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(parsed.password, 10);
  const user = await repository.create({
    name: parsed.name,
    email: parsed.email,
    passwordHash,
  });

  return { message: "User registered successfully", user };
};

export const login = async (
  input: LoginInput,
  repository: UserRepository = {
    findByEmail: async () => null,
    create: async () => null,
  },
) => {
  const parsed = loginSchema.parse(input);

  const user = await repository.findByEmail(parsed.email);
  if (!user || typeof user !== "object") {
    throw new AppError("Invalid email or password", 401);
  }

  const passwordHash = "passwordHash" in user ? String(user.passwordHash) : "";
  const isPasswordValid = await bcrypt.compare(parsed.password, passwordHash);
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  return {
    message: "Login successful",
    user: {
      id: "id" in user ? user.id : undefined,
      name: "name" in user ? user.name : undefined,
      email: "email" in user ? user.email : undefined,
    },
  };
};

export default {
  register,
  login,
};