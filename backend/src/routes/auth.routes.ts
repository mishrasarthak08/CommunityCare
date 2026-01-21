import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { loginSchema, signupSchema } from '../input/auth.schema';
import { generatePayload, registerUser, verifyPassword } from '../services/auth.service';

import { z } from 'zod';

export async function authRoutes(app: FastifyInstance) {
    const server = app.withTypeProvider<ZodTypeProvider>();

    server.post(
        '/signup',
        {
            schema: {
                body: signupSchema,
                tags: ['Auth'],
                response: {
                    201: z.object({
                        id: z.string(),
                        name: z.string(),
                        email: z.string(),
                        role: z.string(),
                    }),
                },
            },
        },
        async (request, reply) => {
            const user = await registerUser(request.body);
            return reply.code(201).send(user);
        }
    );

    server.post(
        '/login',
        {
            schema: {
                body: loginSchema,
                tags: ['Auth'],
                response: {
                    200: z.object({
                        accessToken: z.string(),
                    }),
                    401: z.object({
                        message: z.string(),
                    }),
                },
            },
        },
        async (request, reply) => {
            const user = await verifyPassword(request.body);

            if (!user) {
                return reply.code(401).send({ message: 'Invalid email or password' });
            }

            const payload = generatePayload(user);
            const token = server.jwt.sign(payload);

            return { accessToken: token };
        }
    );

    server.get(
        '/me',
        {
            onRequest: [app.authenticate],
            schema: {
                tags: ['Auth'],
                response: {
                    200: z.object({
                        id: z.string(),
                        name: z.string(),
                        email: z.string(),
                        role: z.string(),
                    }),
                },
            },
        },
        async (request) => {
            return request.user;
        }
    );
}
