"use client";

import { HistoricoChartDTO } from "@/app/dtos/dtos";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";


interface AreaChartProps {
  data: HistoricoChartDTO[]; // Use o DTO que exportamos do Service
  viewType: string;
}

const chartConfig = {
  pedidos: {
    label: "Total de Pedidos",
    color: "#2563eb",
  },
} satisfies ChartConfig;

const areaChart = ({ data }: AreaChartProps) => {

  const formattedData = data.map((item) => ({
    date: item.date,
    count: item.count,
  }));

  return (
    <Card className="bg-zinc-900 border border-zinc-800">
      <CardHeader>
        <CardTitle className="text-white">Area Chart - Gradient</CardTitle>
        <CardDescription>Historico de Pedidos por Data</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="text-blacks">
          <AreaChart
            accessibilityLayer
            data={formattedData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={22} 
              tickFormatter={(value) => {
                const date = new Date(value);
                if (isNaN(date.getTime())) return "";
                return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}`;
              }}
              style={{ fontSize: "10px", fill: "var(--muted-foreground)" }} // 4. Fonte menor
            />
            <YAxis hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillPedidos" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-pedidos)"
                  stopOpacity={0.9}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-pedidos)"
                  stopOpacity={0.2}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="count"
              name="pedidos"
              type="monotone"
              fill="url(#fillPedidos)"
              fillOpacity={0.4}
              stroke="var(--color-pedidos)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default areaChart;
