import { PedidosController } from "../controllers/pedidosController";

export class PedidosServices {
    constructor(private pedidosController: PedidosController) { }

    async getPedidos(filtro: string | null) {
        const pedidos = await this.pedidosController.getPedidos(filtro);
        return pedidos;

    }
}