import { z } from 'zod';

export const createPatientSchema = z.object({
    name: z.string().min(1),
    dob: z.string().optional(), // ISO String preferred
    contactInfo: z.string().optional(),
    address: z.string().optional(),
    assignedToUserId: z.string().optional(),
});

export const updatePatientSchema = createPatientSchema.partial();

export const searchPatientSchema = z.object({
    query: z.string().optional(),
});

export const patientParamsSchema = z.object({
    id: z.string().uuid(),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
export type SearchPatientInput = z.infer<typeof searchPatientSchema>;
export type PatientParams = z.infer<typeof patientParamsSchema>;
