import { z } from 'zod';

export const createMedicationSchema = z.object({
    name: z.string().min(1),
    dosage: z.string().min(1),
    schedule: z.string(), // Accepting JSON string or we can refine logic later.
    // MVP: Client sends stringified JSON or plain string description.
    // Prisma schema has Json but API body usually sends JSON object.
    // Let's use any method for flexibility or specific array of strings.
    // For simplicity, let's accept array of strings (times).
    patientId: z.string().uuid(),
    inventory: z.number().int().nonnegative().optional(),
});

// If we want detailed validation for schedule
const scheduleSchema = z.array(z.string()).or(z.object({ cron: z.string() }));
// But Zod to Prisma Json usually needs simple handling.
// Let's stick to simple input for now and cast it.

export const updateMedicationSchema = createMedicationSchema.partial().omit({ patientId: true });

export const medicationParamsSchema = z.object({
    id: z.string().uuid(),
});

// We might need a schema where schedule is actual JSON object
export const createMedicationJsonSchema = z.object({
    name: z.string().min(1),
    dosage: z.string().min(1),
    schedule: z.any(), // Let backend service handle validation or storing
    patientId: z.string().uuid(),
    inventory: z.number().int().nonnegative().optional(),
});

export const updateMedicationJsonSchema = createMedicationJsonSchema.partial().omit({ patientId: true });

export type CreateMedicationInput = z.infer<typeof createMedicationJsonSchema>;
export type UpdateMedicationInput = z.infer<typeof updateMedicationJsonSchema>;
export type MedicationParams = z.infer<typeof medicationParamsSchema>;
