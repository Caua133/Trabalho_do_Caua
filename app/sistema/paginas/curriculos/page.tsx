"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { Badge, Button, Card, Input } from "../../../../components/ui";
import { Curriculo, loadCurriculos } from "../../../../lib/curriculos";

export default function CurriculosPage() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([]);
  const [filter, setFilter] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setCurriculos(loadCurriculos());
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setFilter(query), 200);
    return () => window.clearTimeout(timer);
  }, [query]);

  const results = useMemo(() => {
    const term = filter.toLowerCase().trim();
    if (!term) return curriculos;
    return curriculos.filter((item) => {
      return item.name.toLowerCase().includes(term) || item.title.toLowerCase().includes(term);
    });
  }, [curriculos, filter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Lista de Currículos</h1>
          <p className="mt-2 text-slate-600">Filtre por nome ou cargo para encontrar o candidato ideal.</p>
        </div>
        <Link href="/sistema/paginas/curriculos/novo">
          <Button variant="secondary">Cadastrar novo currículo</Button>
        </Link>
      </div>

      <div className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <label className="relative block">
          <span className="sr-only">Buscar currículos</span>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            <FiSearch className="h-5 w-5" />
          </div>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Pesquisar por nome ou cargo"
            className="pl-12"
          />
        </label>
      </div>

      <div className="grid gap-6">
        {results.length === 0 ? (
          <Card className="border-dashed border-slate-300 text-slate-600">
            Nenhum currículo corresponde à pesquisa. Tente outro termo.
          </Card>
        ) : (
          results.map((curriculo) => (
            <Card key={curriculo.id} className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <div className="flex items-center gap-4">
                  <img src={curriculo.photo} alt={curriculo.name} className="h-16 w-16 rounded-3xl border border-slate-200 object-cover" />
                  <div>
                    <p className="text-xl font-semibold text-slate-950">{curriculo.name}</p>
                    <p className="text-sm text-slate-500">{curriculo.title}</p>
                  </div>
                </div>
                <p className="mt-5 text-slate-600">{curriculo.summary}</p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <Badge>{curriculo.location}</Badge>
                <Link href={`/sistema/paginas/curriculos/${curriculo.id}`} className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                  Ver detalhes
                </Link>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
