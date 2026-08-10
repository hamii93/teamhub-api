import userRepository from "./modules/auth/users/user.repository.js";
async function testPrisma() {
    const user = await userRepository.create({ 
        name:"Hamed",
        email: "[hamed@test.com](mailto:hamed@test.com)",
        passwordHash: "temporary-hash",
    });
    console.log(user);
}

testPrisma();