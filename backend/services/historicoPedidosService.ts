import { HistoricoChartDTO, PrismaHistoricoInput } from "@/app/dtos/dtos";
import { HistoricoPedidosController } from "../controllers/historicoPedidosController";

export class HistoricoPedidosService {
  constructor(private historicoPedidosController: HistoricoPedidosController) {}

  async getHistoricoPedidos(filtro: "mes" | "ano") {
    const data = await this.historicoPedidosController.getHistoricoPedidos();

    if (filtro === "ano") {
      return this.groupByMonth(data);
    }
    return this.groupByDay(data);
  }

  private groupByDay(data: PrismaHistoricoInput[]): HistoricoChartDTO[] {
    const grouped = data.reduce<Record<string, number>>((acc, curr) => {
      const dateObj = new Date(curr.created_at);
      const day = dateObj.toISOString().split("T")[0];

      acc[day] = (acc[day] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(grouped).map(([date, count]) => ({
      date,
      count,
    }));
  }

  private groupByMonth(data: PrismaHistoricoInput[]): HistoricoChartDTO[] {
    const grouped = data.reduce<Record<string, number>>((acc, curr) => {
      const dateObj = new Date(curr.created_at);
      const month = dateObj.toISOString().substring(0, 7); // YYYY-MM

      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(grouped).map(([date, count]) => ({
      date,
      count,
    }));
  }
}
