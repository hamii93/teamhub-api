import app from "./app.js";
import { env } from "./config/env.js";

const PORT = env.port;

const startServer = (port: number, attempt = 1) => {
    const server = app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

    server.on("error", (error: NodeJS.ErrnoException) => {
        if (error.code === "EADDRINUSE" && attempt < 5) {
            const nextPort = port + 1;
            console.warn(`Port ${port} is busy. Trying ${nextPort}...`);
            server.close();
            startServer(nextPort, attempt + 1);
            return;
        }

        console.error("Server failed to start", error);
        process.exit(1);
    });

    return server;
};

const server = startServer(PORT);

export default server;