import { CreateMedicationInput, UpdateMedicationInput } from '../input/medication.schema';
import { prisma } from '../lib/prisma';

export async function createMedication(input: CreateMedicationInput) {
    return prisma.medication.create({
        data: {
            name: input.name,
            dosage: input.dosage,
            schedule: input.schedule, // Prisma handles JSON
            inventory: input.inventory || 0,
            patient: { connect: { id: input.patientId } },
        },
    });
}

export async function getMedications(patientId?: string) {
    if (patientId) {
        return prisma.medication.findMany({
            where: { patientId },
            orderBy: { createdAt: 'desc' },
        });
    }
    return prisma.medication.findMany({
        orderBy: { createdAt: 'desc' },
        include: { patient: { select: { name: true } } }
    });
}

export async function getMedicationById(id: string) {
    return prisma.medication.findUnique({
        where: { id },
    });
}

export async function updateMedication(id: string, input: UpdateMedicationInput) {
    return prisma.medication.update({
        where: { id },
        data: input,
    });
}

export async function deleteMedication(id: string) {
    return prisma.medication.delete({
        where: { id },
    });
}
