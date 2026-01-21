import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { createAppointmentSchema, updateAppointmentSchema, appointmentParamsSchema } from '../input/appointment.schema';
import * as appointmentService from '../services/appointment.service';

export async function appointmentRoutes(app: FastifyInstance) {
    const server = app.withTypeProvider<ZodTypeProvider>();

    server.addHook('onRequest', app.authenticate);

    server.post(
        '/',
        {
            schema: {
                body: createAppointmentSchema,
                tags: ['Appointments'],
            },
        },
        async (request, reply) => {
            const appt = await appointmentService.createAppointment(request.body, request.user.id);
            return reply.code(201).send(appt);
        }
    );

    server.get(
        '/',
        {
            schema: {
                tags: ['Appointments'],
            },
        },
        async (request) => {
            return appointmentService.getAppointments(request.user.id, request.user.role);
        }
    );

    server.get(
        '/:id',
        {
            schema: {
                params: appointmentParamsSchema,
                tags: ['Appointments'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const appt = await appointmentService.getAppointmentById(id);
            if (!appt) return reply.code(404).send({ message: 'Appointment not found' });
            return appt;
        }
    );

    server.patch(
        '/:id',
        {
            schema: {
                params: appointmentParamsSchema,
                body: updateAppointmentSchema,
                tags: ['Appointments'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            try {
                const appt = await appointmentService.updateAppointment(id, request.body);
                return appt;
            } catch (e) {
                return reply.code(404).send({ message: 'Appointment not found' });
            }
        }
    );

    server.delete(
        '/:id',
        {
            schema: {
                params: appointmentParamsSchema,
                tags: ['Appointments'],
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            try {
                await appointmentService.deleteAppointment(id);
                return reply.code(204).send();
            } catch (e) {
                return reply.code(404).send({ message: 'Appointment not found' });
            }
        }
    );
}
