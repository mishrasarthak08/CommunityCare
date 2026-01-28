import 'dotenv/config';
import { PrismaClient, Role } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import bcrypt from 'bcryptjs';

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    const password = await bcrypt.hash('password123', 10);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@community.care' },
        update: {},
        create: {
            email: 'admin@community.care',
            password,
            role: Role.ADMIN,
        },
    });

    const worker = await prisma.user.upsert({
        where: { email: 'worker@community.care' },
        update: {},
        create: {
            email: 'worker@community.care',
            password,
            role: Role.WORKER,
        },
    });

    console.log({ admin, worker });

    // Create Test Patients
    // assignedToUserId is set to null so ALL workers can see them (shared)
    const patients = [
        {
            name: "Rahul Sharma",
            dob: new Date("1980-05-15"),
            contactInfo: "+91 98765 43210",
            address: "123, Gandhi Nagar, Delhi",
            assignedToUserId: null
        },
        {
            name: "Shane Joseph",
            dob: new Date("2005-09-24"),
            contactInfo: "+91 98765 43210",
            address: "123, Baner, Pune",
            assignedToUserId: null
        },
        {
            name: "Priya Patel",
            dob: new Date("1992-08-22"),
            contactInfo: "priya.p@example.com",
            address: "45, Sector 18, Noida",
            assignedToUserId: null
        },
        {
            name: "Amit Singh",
            dob: new Date("1975-12-10"),
            contactInfo: "+91 87654 32109",
            address: "789, Civil Lines, Jaipur",
            assignedToUserId: null
        },
        {
            name: "Sita Devi",
            dob: new Date("1955-03-30"),
            contactInfo: "N/A",
            address: "Village Rampur, Dist. Agra",
            assignedToUserId: null
        },
        {
            name: "John Doe",
            dob: new Date("1990-01-01"),
            contactInfo: "john.doe@example.com",
            address: "Flat 101, High Rise Apts, Mumbai",
            assignedToUserId: null
        }
    ];

    for (const p of patients) {
        // Simple check to avoid duplicates on re-runs if name matches
        const existing = await prisma.patient.findFirst({
            where: { name: p.name }
        });

        if (!existing) {
            await prisma.patient.create({
                data: p
            });
            console.log(`Created patient: ${p.name}`);
        } else {
            // Update to unassigned if already exists so user can see them
            await prisma.patient.update({
                where: { id: existing.id },
                data: { assignedToUserId: null }
            });
            console.log(`Updated patient to be unassigned: ${p.name}`);
        }
    }

    // Create Test Appointments
    // We need to fetch patients first to get their IDs
    const allPatients = await prisma.patient.findMany();
    if (allPatients.length > 0) {
        const today = new Date();
        const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
        const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
        const lastWeek = new Date(today); lastWeek.setDate(today.getDate() - 7);

        const appointments = [
            {
                date: today,
                type: "Diabetes Follow-up",
                status: "SCHEDULED",
                notes: "Regular checkup",
                patientId: allPatients[0].id,
                workerId: worker.id
            },
            {
                date: tomorrow,
                type: "Hypertension Review",
                status: "SCHEDULED",
                notes: "Check BP",
                patientId: allPatients[1] ? allPatients[1].id : allPatients[0].id,
                workerId: worker.id
            },
            {
                date: yesterday,
                type: "Initial Consultation",
                status: "COMPLETED",
                notes: "Patient intake form",
                patientId: allPatients[2] ? allPatients[2].id : allPatients[0].id,
                workerId: worker.id
            },
            {
                date: lastWeek,
                type: "Lab Results Review",
                status: "MISSED",
                notes: "Patient did not show up",
                patientId: allPatients[3] ? allPatients[3].id : allPatients[0].id,
                workerId: worker.id
            }
        ];

        for (const appt of appointments) {
            await prisma.appointment.create({
                data: {
                    date: appt.date,
                    type: appt.type,
                    status: appt.status as any,
                    notes: appt.notes,
                    patientId: appt.patientId,
                    workerId: appt.workerId
                }
            });
            console.log(`Created appointment: ${appt.type} for patient ${appt.patientId}`);
        }
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
