"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowLeft, FiAtSign, FiMapPin, FiPhone, FiUser } from "react-icons/fi";
import { Badge, Card } from "../../../../../components/ui";
import { Curriculo, findCurriculoById } from "../../../../../lib/curriculos";

export default function CurriculoDetalhesPage({ params }: { params: { id: string } }) {
  const [curriculo, setCurriculo] = useState<Curriculo | null>(null);

  useEffect(() => {
    setCurriculo(findCurriculoById(params.id));
  }, [params.id]);

  if (!curriculo) {
    return (
      <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-700">Carregando ou currículo não encontrado. Verifique o ID e tente novamente.</p>
        <Link href="/sistema/paginas/curriculos" className="text-emerald-700 hover:text-emerald-800">
          <FiArrowLeft className="inline-block h-4 w-4" /> Voltar para lista
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-emerald-700">Currículo</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950">{curriculo.name}</h1>
          <p className="mt-2 text-slate-600">{curriculo.title}</p>
        </div>
        <Link href="/sistema/paginas/curriculos" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800">
          <FiArrowLeft className="h-4 w-4" /> Voltar
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <Card className="space-y-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <img src={curriculo.photo} alt={curriculo.name} className="h-28 w-28 rounded-3xl border border-slate-200 object-cover" />
            <div>
              <p className="text-xl font-semibold text-slate-950">{curriculo.name}</p>
              <p className="text-slate-500">{curriculo.location}</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-600">
              <FiAtSign className="h-4 w-4" /> <span>{curriculo.email}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <FiPhone className="h-4 w-4" /> <span>{curriculo.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <FiUser className="h-4 w-4" /> <span>CPF: {curriculo.cpf}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <FiMapPin className="h-4 w-4" /> <span>{curriculo.location}</span>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-semibold text-slate-950">Resumo profissional</h2>
            <p className="mt-4 text-slate-600">{curriculo.summary}</p>
          </Card>

          <Card>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge>Habilidades</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {curriculo.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-700">
                  {skill}
                </span>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-slate-950">Experiências</h2>
            <div className="mt-4 space-y-4">
              {curriculo.experiences.map((item) => (
                <div key={`${item.company}-${item.role}`}>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-lg font-semibold text-slate-900">{item.role}</p>
                    <span className="text-sm text-slate-500">{item.period}</span>
                  </div>
                  <p className="text-sm text-slate-600">{item.company}</p>
                  <p className="mt-2 text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-slate-950">Formação acadêmica</h2>
            <div className="mt-4 space-y-4">
              {curriculo.education.map((item) => (
                <div key={`${item.institution}-${item.course}`}>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-lg font-semibold text-slate-900">{item.course}</p>
                    <span className="text-sm text-slate-500">{item.period}</span>
                  </div>
                  <p className="mt-2 text-slate-600">{item.institution}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
