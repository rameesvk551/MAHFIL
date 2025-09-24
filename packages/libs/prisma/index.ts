import {PrismaClient }from '@prisma/client';




declare global {  // allow global `var` declarations
namespace globalThis{
    var prismaDb: PrismaClient | undefined;
}
}

const prisma = global.prismaDb || new PrismaClient();
if (process.env.NODE_ENV !== 'production') global.prismaDb = prisma;
export default prisma;
