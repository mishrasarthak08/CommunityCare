import bcrypt from 'bcryptjs';
import { User } from '@prisma/client';
import { LoginInput, SignupInput } from '../input/auth.schema';
import { prisma } from '../lib/prisma';

export async function registerUser(input: SignupInput) {
    const { name, email, password, role } = input;
    const hash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hash,
            role: role || 'WORKER',
        },
    });

    return { id: user.id, name: user.name, email: user.email, role: user.role };
}

export async function verifyPassword(input: LoginInput) {
    const user = await prisma.user.findUnique({
        where: { email: input.email },
    });

    if (!user) return null;

    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) return null;

    return user;
}

export function generatePayload(user: User) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
}
