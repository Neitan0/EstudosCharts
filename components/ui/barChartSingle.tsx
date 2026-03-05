"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { BarChartSingleProps } from "@/app/dtos/dtos"

const chartConfig = {
  quantidade: {
    label: "subrotas",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig


const BarChartSingle = ({ data, viewType }: BarChartSingleProps) => {


  if (!data || !Array.isArray(data)) {
    return <div className="text-zinc-500 p-4">Carregando dados...</div>;
  }

  const chartData = data.map(item => ({
    name: item.subrota || "Não Definida", 
    total: item._count.id
  }));


  return (
    <Card className="bg-zinc-900 border border-zinc-800">
      <CardHeader>
        <CardTitle className="text-white">Análise por Subrota</CardTitle>
        <CardDescription>
          {viewType === "" ? "Todas as subrotas" : `Filtrado por: ${viewType}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Ajustado h-72 para uma altura padrão visível */}
        <ChartContainer config={chartConfig} className="h-72 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} stroke="#333" />
            <XAxis
              dataKey="name" // Nome da subrota no eixo X
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 1)}
              className="text-[10px] uppercase"
            />
            <YAxis
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              fontSize={12}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar 
               dataKey="total" // Quantidade de pedidos no tamanho da barra
               fill="var(--chart-1)" 
               radius={[4, 4, 0, 0]} 
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default BarChartSingle;