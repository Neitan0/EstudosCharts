"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "A stacked bar chart with a legend";
const chartData = [
  { month: "January", desktop: 186, android: 80, iOS: 50 },
  { month: "February", desktop: 305, android: 200, iOS: 150 },
  { month: "March", desktop: 237, android: 120, iOS: 100 },
  { month: "April", desktop: 73, android: 190, iOS: 80 },
  { month: "May", desktop: 209, android: 130, iOS: 90 },
  { month: "June", desktop: 214, android: 140, iOS: 120 },
];

// 1. Transformação dos dados para Porcentagem (0-100)
const chartDataPercentage = chartData.map((item) => {
  const total = item.desktop + item.android + item.iOS;

  return {
    month: item.month,
    // Calculando a porcentagem de cada um
    desktop: Number(((item.desktop / total) * 100).toFixed(1)),
    android: Number(((item.android / total) * 100).toFixed(1)),
    iOS: Number(((item.iOS / total) * 100).toFixed(1)),
    // Guardamos o valor original para mostrar no Tooltip se quiser
    rawDesktop: item.desktop,
    rawAndroid: item.android,
    rawiOS: item.iOS,
  };
});

const chartConfig = {
   iOS: {
    label: "iOS",
    color: "var(--chart-3)",
  },
  android: {
    label: "Android",
    color: "var(--chart-2)",
  },
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const BarStacked = () => {
  return (
    <Card className="bg-zinc-900 border border-zinc-800">
      <CardHeader>
        <CardTitle className="text-white">Bar Chart - Stacked + Legend</CardTitle>
        <CardDescription className="text-zinc-400">January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-72 w-full text-white">
          <BarChart
            accessibilityLayer
            data={chartDataPercentage}
            stackOffset="expand"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            {/* <YAxis 
              tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            /> */}
            <ChartTooltip
              content={
                <ChartTooltipContent
                  hideLabel
                  formatter={(value, name) => (
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            chartConfig[name as keyof typeof chartConfig]
                              ?.color,
                        }}
                      />
                      <span className="text-black">
                        {chartConfig[name as keyof typeof chartConfig]?.label}:
                      </span>
                      <span className="font-mono font-medium text-black">
                        {typeof value === "number" ? value.toFixed(1) : value}%
                      </span>
                    </div>
                  )}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="desktop"
              stackId="a"
              fill="var(--color-desktop)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="android"
              stackId="a"
              fill="var(--color-android)"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="iOS"
              stackId="a"
              fill="var(--color-iOS)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default BarStacked;
