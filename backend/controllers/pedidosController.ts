import { prisma } from "@/lib/prisma";

export class PedidosController {
    async getPedidos(filtro: string | null) {
        const stats = await prisma.pedidos.groupBy({
            by: ['subrota'],
            where: {
                subrota: filtro || undefined, 
            },
            _count: { id: true },
            orderBy: { subrota: 'asc' },
        });
        return stats;
    }
}