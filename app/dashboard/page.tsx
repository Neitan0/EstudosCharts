"use client";

import BarCharts from "@/components/ui/BarChart";
import BarChartSingle from "@/components/ui/barChartSingle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCallback, useEffect, useState } from "react";
import { pedidos } from "../../generated/prisma/client";
import BarStacked from "@/components/ui/barStacked";
import AreaChart from "@/components/ui/AreaChart";
import { Button } from "@/components/ui/button";
import { HistoricoChartDTO, PedidoAgrupado } from "../dtos/dtos";
import { Loader2 } from "lucide-react";

export default function Dashboard() {
  const [pedidos, setPedidos] = useState<PedidoAgrupado[]>([]);

  const [historicoPedidos, setHistoricoPedidos] = useState<HistoricoChartDTO[]>(
    [],
  );

  const [viewType, setViewType] = useState<"mes" | "ano">("mes");

  const [loading, setLoading] = useState(false);

  const [filtro, setFiltro] = useState("");

  const [subrotasParaBotoes, setSubrotasParaBotoes] = useState<pedidos[]>([]);

  const fetchHistoricoPedidos = useCallback(async () => {
    try {
      setLoading(true);
      setHistoricoPedidos([]); // Limpa os dados anteriores para evitar confusão
      const response = await fetch(`/api/historicoPedidos?filtro=${viewType}`);
      if (!response.ok) {
        throw new Error("Failed to fetch historico pedidos");
      }
      const data = await response.json();
      console.log("Historico Pedidos fetched:", data);
      setHistoricoPedidos(data);
    } catch (error) {
      console.error("Error fetching historico pedidos:", error);
    } finally {
      setLoading(false);
    }
  }, [viewType]);

  const fetchPedidos = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/pedidos?filtro=${filtro}`);
      if (!response.ok) {
        throw new Error("Failed to fetch pedidos");
      }
      const data = await response.json();
      console.log("Pedidos fetched:", data);
      setPedidos(data);

      if (!filtro && subrotasParaBotoes.length === 0) {
        setSubrotasParaBotoes(data);
        console.log("Subrotas para botões:", data);
      }
    } catch (error) {
      console.error("Error fetching pedidos:", error);
    } finally {
      setLoading(false);
    }
  }, [filtro, subrotasParaBotoes]);

  useEffect(() => {
    fetchPedidos();
    fetchHistoricoPedidos();
  }, [fetchPedidos, fetchHistoricoPedidos]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 font-sans p-4">
      <main className="flex w-full max-w-6xl flex-col bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden">
        <header className="p-8 border-b border-zinc-800/50">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
            Dashboard
          </h2>
          <p className="text-sm text-zinc-400">
            Dashboard de análise de dados.
          </p>
        </header>

        {/* GRAFICO APENAS PARA TESTE */}

        <div className="p-8 grid gap-8">
          <Card className="bg-zinc-950 border-zinc-800 shadow-md flex">
            <CardHeader className="text-xs uppercase tracking-widest text-zinc-500">
              <CardTitle className="text-lg text-zinc-100">
                Análise de Pedidos
              </CardTitle>
              <CardDescription className="text-zinc-500">
                Quantidade de pedidos por data.
              </CardDescription>
            </CardHeader>
            <CardContent className="gap-4 p-6 text-black ">
              <div className=" items-center justify-center rounded-xl bg-zinc-900/50 p-4 border border-zinc-800/50 ">
                <BarCharts />
              </div>
            </CardContent>
          </Card>

          {/* GRAFICO PEGANDO DADOS DO BANCO PARA EXIBIR QUANTIDADES POR SUBROTA */}

          <div className="w-full gap-6">
            <Card className="bg-zinc-950 border-zinc-800 shadow-md border-dashed hover:border-zinc-700 transition-colors ">
              <CardHeader className="text-xs uppercase tracking-widest text-zinc-500">
                <CardTitle className="text-lg text-zinc-100">
                  Análise de Subrotas
                </CardTitle>
                <CardDescription className="text-zinc-500">
                  Quantidade de pedidos por Subrota.
                </CardDescription>
                <div className="flex overflow-x-auto bg-zinc-900 p-2 rounded-lg w-full border border-zinc-800 gap-2 mt-6 no-scrollbar">
                  <button
                    onClick={() => setFiltro("")}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                      filtro === ""
                        ? "bg-zinc-800 text-white shadow-sm"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    TODAS
                  </button>
                  {subrotasParaBotoes.map((item) => (
                    <button
                      key={item.subrota}
                      onClick={() => setFiltro(item.subrota ?? "")}
                      className={`shrink-0 px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                        filtro === item.subrota
                          ? "bg-zinc-800 text-white shadow-sm"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {(item.subrota ?? "").toUpperCase()}
                    </button>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="text-xs uppercase tracking-widest text-zinc-500">
                {loading ? (
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Loader2 className="animate-spin" />
                    Carregando dados...
                  </div>
                ) : (
                  <BarChartSingle data={pedidos} viewType={filtro} />
                )}
              </CardContent>
            </Card>

            {/* GRAFITO DE TESTE COM PORCENTAGEM DE FORMA STACKED */}

            <Card className="bg-zinc-950 border-zinc-800 shadow-md border-dashed hover:border-zinc-700 transition-colors my-8">
              <CardHeader>
                <CardTitle className="text-lg text-zinc-100">
                  Análise de Usuarios
                </CardTitle>
                <CardDescription className="text-zinc-500">
                  Quantidade de usuarios por porcentagem.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs uppercase tracking-widest text-zinc-500">
                <BarStacked />
              </CardContent>
            </Card>

            {/* GRAFICO DE HISTÓRICO DE PEDIDOS PEGANDO DO BANCO E MOSTRANDO BASEADO NA QUANTIDADE DE PEDIDOS POR DATA */}

            <Card className="bg-zinc-950 border-zinc-800 shadow-md border-dashed hover:border-zinc-700 transition-colors ">
              <CardHeader className="text-xs uppercase tracking-widest text-zinc-500">
                <CardTitle className="text-lg text-zinc-100">
                  Análise de Historico de pedidos.
                </CardTitle>
                <CardDescription className="text-zinc-500">
                  Quantidade de Historico de Pedidos por data.
                </CardDescription>
                <div className="flex gap-2 mt-6">
                  <Button
                    variant={viewType === "mes" ? "default" : "outline"}
                    onClick={() => setViewType("mes")}
                  >
                    Mês (Dias)
                  </Button>
                  <Button
                    variant={viewType === "ano" ? "default" : "outline"}
                    onClick={() => setViewType("ano")}
                  >
                    Ano (Meses)
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="text-xs uppercase tracking-widest text-zinc-500">
                {loading ? (
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Loader2 className="animate-spin" />
                    Carregando dados...
                  </div>
                ) : (
                  <AreaChart
                    data={historicoPedidos}
                    viewType={viewType}
                    key={`${viewType}-${historicoPedidos.length}`}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
