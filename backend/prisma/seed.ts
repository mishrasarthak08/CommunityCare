import 'dotenv/config';
import { PrismaClient, Role } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import bcrypt from 'bcryptjs';

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    const password = await bcrypt.hash('password123', 10);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@community.care' },
        update: {},
        create: {
            email: 'admin@community.care',
            password,
            role: Role.ADMIN,
        },
    });

    const worker = await prisma.user.upsert({
        where: { email: 'worker@community.care' },
        update: {},
        create: {
            email: 'worker@community.care',
            password,
            role: Role.WORKER,
        },
    });

    console.log({ admin, worker });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
