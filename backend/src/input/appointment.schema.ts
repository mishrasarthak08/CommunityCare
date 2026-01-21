import { z } from 'zod';
import { AppointmentStatus } from '@prisma/client';

export const createAppointmentSchema = z.object({
    date: z.string(), // ISO Date Time string
    type: z.string().min(1),
    patientId: z.string().uuid(),
    notes: z.string().optional(),
    status: z.nativeEnum(AppointmentStatus).optional(),
});

export const updateAppointmentSchema = z.object({
    date: z.string().optional(),
    type: z.string().optional(),
    notes: z.string().optional(),
    status: z.nativeEnum(AppointmentStatus).optional(),
});

export const appointmentParamsSchema = z.object({
    id: z.string().uuid(),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
export type UpdateAppointmentInput = z.infer<typeof updateAppointmentSchema>;
export type AppointmentParams = z.infer<typeof appointmentParamsSchema>;
