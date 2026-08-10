import express from "express";
import router from "./routes/index.js";
import authRouter from "./modules/auth/auth.routes.js";
import { errorHandler, notFoundHandler } from "./middlewares/error-handler.js";

const app = express();
app.use(express.json());

app.use(router);
app.use("/auth", authRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
