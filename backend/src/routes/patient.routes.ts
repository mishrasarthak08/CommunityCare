import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { createPatientSchema, updatePatientSchema, patientParamsSchema, searchPatientSchema } from '../input/patient.schema';
import * as patientService from '../services/patient.service';

export async function patientRoutes(app: FastifyInstance) {
    const server = app.withTypeProvider<ZodTypeProvider>();

    server.addHook('onRequest', app.authenticate);

    server.post(
        '/',
        {
            schema: {
                body: createPatientSchema,
                tags: ['Patients'],
            },
        },
        async (request, reply) => {
            const patient = await patientService.createPatient(request.body, request.user.id);
            return reply.code(201).send(patient);
        }
    );

    server.get(
        '/',
        {
            schema: {
                querystring: searchPatientSchema,
                tags: ['Patients'],
            },
        },
        async (request) => {
            const { query } = request.query;
            return patientService.getPatients(request.user.id, request.user.role, query);
        }
    );

    server.get(
        '/:id',
        {
            schema: {
                params: patientParamsSchema,
                tags: ['Patients'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const patient = await patientService.getPatientById(id);
            if (!patient) return reply.code(404).send({ message: 'Patient not found' });
            return patient;
        }
    );

    server.patch(
        '/:id',
        {
            schema: {
                params: patientParamsSchema,
                body: updatePatientSchema,
                tags: ['Patients'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            try {
                const patient = await patientService.updatePatient(id, request.body);
                return patient;
            } catch (e) {
                return reply.code(404).send({ message: 'Patient not found' });
            }
        }
    );

    server.delete(
        '/:id',
        {
            schema: {
                params: patientParamsSchema,
                tags: ['Patients'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            try {
                await patientService.deletePatient(id);
                return reply.code(204).send();
            } catch (e) {
                return reply.code(404).send({ message: 'Patient not found' });
            }
        }
    );
}
