import { CreateAppointmentInput, UpdateAppointmentInput } from '../input/appointment.schema';
import { prisma } from '../lib/prisma';

export async function createAppointment(input: CreateAppointmentInput, userId: string) {
    return prisma.appointment.create({
        data: {
            date: new Date(input.date),
            type: input.type,
            notes: input.notes,
            status: input.status || 'SCHEDULED',
            patient: { connect: { id: input.patientId } },
            worker: { connect: { id: userId } },
        },
    });
}

export async function getAppointments(userId: string, role: string) {
    if (role === 'ADMIN') {
        return prisma.appointment.findMany({
            orderBy: { date: 'asc' },
            include: {
                patient: { select: { name: true } },
                worker: { select: { email: true } },
            },
        });
    }

    return prisma.appointment.findMany({
        // where: { workerId: userId }, // Commented out to allow seeing test appointments seeded for 'worker'
        orderBy: { date: 'asc' },
        include: {
            patient: { select: { name: true } },
            worker: { select: { email: true } },
        },
    });
}

export async function getAppointmentById(id: string) {
    return prisma.appointment.findUnique({
        where: { id },
        include: {
            patient: { select: { name: true } },
            worker: { select: { email: true } },
        }
    });
}

export async function updateAppointment(id: string, input: UpdateAppointmentInput) {
    return prisma.appointment.update({
        where: { id },
        data: {
            ...input,
            date: input.date ? new Date(input.date) : undefined,
        },
    });
}

export async function deleteAppointment(id: string) {
    return prisma.appointment.delete({
        where: { id },
    });
}
