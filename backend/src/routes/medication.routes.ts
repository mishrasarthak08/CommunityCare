import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { createMedicationJsonSchema, updateMedicationJsonSchema, medicationParamsSchema } from '../input/medication.schema';
import * as medicationService from '../services/medication.service';
import { z } from 'zod';

export async function medicationRoutes(app: FastifyInstance) {
    const server = app.withTypeProvider<ZodTypeProvider>();

    server.addHook('onRequest', app.authenticate);

    server.post(
        '/',
        {
            schema: {
                body: createMedicationJsonSchema,
                tags: ['Medications'],
            },
        },
        async (request, reply) => {
            const med = await medicationService.createMedication(request.body);
            return reply.code(201).send(med);
        }
    );

    server.get(
        '/',
        {
            schema: {
                querystring: z.object({ patientId: z.string().uuid().optional() }),
                tags: ['Medications'],
            },
        },
        async (request) => {
            const { patientId } = request.query;
            return medicationService.getMedications(patientId);
        }
    );

    server.get(
        '/:id',
        {
            schema: {
                params: medicationParamsSchema,
                tags: ['Medications'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const med = await medicationService.getMedicationById(id);
            if (!med) return reply.code(404).send({ message: 'Medication not found' });
            return med;
        }
    );

    server.patch(
        '/:id',
        {
            schema: {
                params: medicationParamsSchema,
                body: updateMedicationJsonSchema,
                tags: ['Medications'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            try {
                const med = await medicationService.updateMedication(id, request.body);
                return med;
            } catch (e) {
                return reply.code(404).send({ message: 'Medication not found' });
            }
        }
    );

    server.delete(
        '/:id',
        {
            schema: {
                params: medicationParamsSchema,
                tags: ['Medications'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            try {
                await medicationService.deleteMedication(id);
                return reply.code(204).send();
            } catch (e) {
                return reply.code(404).send({ message: 'Medication not found' });
            }
        }
    );
}
