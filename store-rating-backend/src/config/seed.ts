import bcrypt from "bcrypt";
import prisma from "./prisma";

async function main() {
  const hashedPassword =
    await bcrypt.hash("Admin@123", 10);

  await prisma.user.upsert({
    where: {
      email: "admin@gmail.com",
    },
    update: {},
    create: {
      name: "System Administrator Account",
      email: "admin@gmail.com",
      address: "Admin Address",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Admin Created");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });