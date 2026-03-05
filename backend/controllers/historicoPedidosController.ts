import { prisma } from "@/lib/prisma";

export class HistoricoPedidosController {
  async getHistoricoPedidos() {
    return await prisma.historico_pedidos.findMany({
      select: {
        id: true,
        created_at: true,
      },
      orderBy: { created_at: 'asc' }
    });
  }
}
