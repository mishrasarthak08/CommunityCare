import { CreatePatientInput, UpdatePatientInput } from '../input/patient.schema';
import { prisma } from '../lib/prisma';

export async function createPatient(input: CreatePatientInput, userId: string) {
    return prisma.patient.create({
        data: {
            ...input,
            assignedToUserId: input.assignedToUserId || userId, // Default to creator if not assigned
            dob: input.dob ? new Date(input.dob) : undefined,
        },
    });
}

export async function getPatients(userId: string, role: string) {
    if (role === 'ADMIN') {
        return prisma.patient.findMany({
            orderBy: { updatedAt: 'desc' },
            include: { assignedToUser: { select: { email: true } } }
        });
    }

    return prisma.patient.findMany({
        where: {
            OR: [
                { assignedToUserId: userId },
                { assignedToUserId: null }
            ]
        },
        orderBy: { updatedAt: 'desc' },
        include: { assignedToUser: { select: { email: true } } }
    });
}

export async function getPatientById(id: string) {
    return prisma.patient.findUnique({
        where: { id },
        include: {
            medications: true,
            appointments: true,
            assignedToUser: { select: { email: true } }
        }
    });
}

export async function updatePatient(id: string, input: UpdatePatientInput) {
    return prisma.patient.update({
        where: { id },
        data: {
            ...input,
            dob: input.dob ? new Date(input.dob) : undefined,
        },
    });
}

export async function deletePatient(id: string) {
    return prisma.patient.delete({
        where: { id },
    });
}
