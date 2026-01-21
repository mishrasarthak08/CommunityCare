/// <reference path="./types/fastify.d.ts" />
import Fastify, { FastifyRequest, FastifyReply } from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import { authRoutes } from './routes/auth.routes';
import { patientRoutes } from './routes/patient.routes';
import { medicationRoutes } from './routes/medication.routes';
import { appointmentRoutes } from './routes/appointment.routes';

const server = Fastify({
    logger: true,
}).withTypeProvider<ZodTypeProvider>();

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

async function main() {
    await server.register(cors);

    await server.register(jwt, {
        secret: process.env.JWT_SECRET || 'supersecret',
    });

    server.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.send(err);
        }
    });

    await server.register(swagger, {
        openapi: {
            info: {
                title: 'CommunityCare API',
                description: 'API for CommunityCare mobile app',
                version: '1.0.0',
            },
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT',
                    },
                },
            },
        },
    });

    await server.register(swaggerUi, {
        routePrefix: '/docs',
    });

    server.get('/health', async () => {
        return { status: 'ok', timestamp: new Date().toISOString() };
    });

    server.get('/', async () => {
        return { message: 'CommunityCare API is running', version: '1.0.0' };
    });

    await server.register(authRoutes);
    await server.register(patientRoutes, { prefix: '/patients' });
    await server.register(medicationRoutes, { prefix: '/medications' });
    await server.register(appointmentRoutes, { prefix: '/appointments' });

    try {
        const port = parseInt(process.env.PORT || '3000');
        await server.listen({ port, host: '0.0.0.0' });
        console.log(`Server listening on http://localhost:${port}`);
        console.log(`Docs available at http://localhost:${port}/docs`);
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
}

main();
