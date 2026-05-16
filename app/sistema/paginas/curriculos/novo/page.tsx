"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Badge, Button, Input, Textarea } from "../../../../../components/ui";
import { createCurriculo, loadCurriculos, type Curriculo } from "../../../../../lib/curriculos";

const defaultCurriculo = {
  name: "",
  title: "",
  email: "",
  phone: "",
  cpf: "",
  summary: "",
  skills: "",
  photo: "",
};

function getNextId() {
  return crypto.randomUUID?.() ?? String(Date.now());
}

export default function NovoCurriculoPage() {
  const [form, setForm] = useState(defaultCurriculo);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined" && !window.localStorage.getItem("cauaEdu-curriculos-v1")) {
      loadCurriculos();
    }
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setForm((current) => ({ ...current, photo: "" }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((current) => ({ ...current, photo: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.title.trim() || !form.email.trim()) {
      toast.error("Preencha nome, cargo e e-mail antes de salvar.");
      return;
    }

    const newCurriculo: Curriculo = {
      id: getNextId(),
      name: form.name.trim(),
      title: form.title.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      cpf: form.cpf.trim(),
      summary: form.summary.trim(),
      skills: form.skills.split(",").map((item) => item.trim()).filter(Boolean),
      experiences: [],
      education: [],
      photo: form.photo || "/profile-1.svg",
      location: "Cidade não informada",
      about: "Currículo cadastrado pelo formulário online.",
    };

    createCurriculo(newCurriculo);
    toast.success("Currículo salvo com sucesso.");
    router.push("/sistema/paginas/curriculos");
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">Cadastrar novo currículo</h1>
            <p className="mt-2 text-slate-600">Preencha os dados do candidato e salve o currículo.</p>
          </div>
          <Badge>Novo currículo</Badge>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <label className="font-medium text-slate-900">Nome completo</label>
            <Input name="name" value={form.name} onChange={handleChange} placeholder="Nome completo" />
          </div>
          <div className="space-y-3">
            <label className="font-medium text-slate-900">Cargo desejado</label>
            <Input name="title" value={form.title} onChange={handleChange} placeholder="Ex: Analista de Marketing" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3">
            <label className="font-medium text-slate-900">E-mail</label>
            <Input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@dominio.com" />
          </div>
          <div className="space-y-3">
            <label className="font-medium text-slate-900">Telefone</label>
            <Input name="phone" value={form.phone} onChange={handleChange} placeholder="(00) 00000-0000" />
          </div>
          <div className="space-y-3">
            <label className="font-medium text-slate-900">CPF</label>
            <Input name="cpf" value={form.cpf} onChange={handleChange} placeholder="000.000.000-00" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="font-medium text-slate-900">Resumo profissional</label>
          <Textarea name="summary" value={form.summary} onChange={handleChange} placeholder="Descreva sua experiência" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <div className="space-y-3">
            <label className="font-medium text-slate-900">Habilidades</label>
            <Input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Comunicação, Planejamento" />
            <p className="text-sm text-slate-500">Separe por vírgula.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <label className="font-medium text-slate-900">Foto do candidato</label>
            <input name="photo" type="file" accept="image/*" onChange={handleFileChange} className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2" />
            {form.photo && <img src={form.photo} alt="Prévia" className="mt-4 h-24 w-24 rounded-3xl object-cover" />}
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit">Salvar currículo</Button>
        </div>
      </form>
    </div>
  );
}
