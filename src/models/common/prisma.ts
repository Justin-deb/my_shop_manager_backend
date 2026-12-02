import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg(
  { connectionString: process.env.DATABASE_URL },
  { schema: "my_shop_manager" }
);

const prisma = new PrismaClient({adapter});

export default prisma;