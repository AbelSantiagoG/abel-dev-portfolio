import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    await prisma.project.createMany({
        data: [
        {
            title: 'Backend Portfolio',
            description: 'API en NestJS con Prisma y PostgreSQL dockerizado.',
            techStack: 'NestJS, Prisma, PostgreSQL, Docker',
            repoUrl: 'https://github.com/AbelSantiagoG/abel-dev-portfolio',
            liveUrl: null,
        },
        {
            title: 'Frontend Portfolio',
            description: 'Sitio de presentación personal consumiendo API y mostrando proyectos.',
            techStack: 'React/Next.js, TypeScript, Tailwind',
            repoUrl: 'https://github.com/AbelSantiagoG/DispositivosMoviles',
            liveUrl: null,
        },
        {
            title: 'Proyecto Data / Automation',
            description: 'Automatización de procesos y análisis con scripts reproducibles.',
            techStack: 'Python, Pandas, APIs',
            repoUrl: 'https://github.com/AbelSantiagoG/ProyectoFinalBD2',
            liveUrl: null,
        },
        ],
        skipDuplicates: true,
    });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
