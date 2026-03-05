import { NextResponse } from "next/server";
import { HistoricoPedidosController } from "@/backend/controllers/historicoPedidosController";
import { HistoricoPedidosService } from "@/backend/services/historicoPedidosService";

const historicoPedidosController = new HistoricoPedidosController();
const historicoPedidosService = new HistoricoPedidosService(historicoPedidosController);

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const filtro = searchParams.get("filtro");

        const historico = await historicoPedidosService.getHistoricoPedidos(filtro as 'mes' | 'ano');
        return NextResponse.json(historico);

    } catch (error) {
        console.error("Error fetching pedidos:", error);

    }
}