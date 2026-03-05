// O que vem do Prisma (Input do Service)
export interface PrismaHistoricoInput {
  id: string | number;
  created_at: Date;
}

// O que sai para o Frontend (O DTO final para o Gráfico)
export interface HistoricoChartDTO {
  date: string;  // "2024-03-01" ou "2024-03"
  count: number; // Valor total somado
}


export interface PedidoAgrupado {
  subrota: string;
  _count: {
    id: number;
  };
}

export interface BarChartSingleProps {
  data: PedidoAgrupado[];
  viewType: string;
}