import prisma from "../../../config/prisma.js";

const userRepository = {
    async findByEmail(email: string) {
        return prisma.user.findUnique({ where: { email } });
    },
    async create(data: Parameters<typeof prisma.user.create>[0]["data"]) {
        return prisma.user.create({ data });
    },
};

export default userRepository;