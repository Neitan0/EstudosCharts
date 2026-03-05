import { PedidosController } from '@/backend/controllers/pedidosController';
import { PedidosServices } from '@/backend/services/pedidosServices';
import {NextResponse} from 'next/server';

const pedidosController = new PedidosController();
const pedidosServices = new PedidosServices(pedidosController);

export async function GET(request: Request) {
    try {
        const url = new URL(request.url);
        const filtro = url.searchParams.get("filtro");
        const pedidos = await pedidosServices.getPedidos(filtro);
        return NextResponse.json(pedidos);
        console.log("Pedidos from API route:", pedidos);
    } catch (error) {
        console.error("Error fetching pedidos:", error);
        return NextResponse.json({ error: "Failed to fetch pedidos" }, { status: 500 });
    }
}