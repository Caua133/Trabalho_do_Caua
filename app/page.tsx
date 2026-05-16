import Link from "next/link";
import { Badge, Button, Card } from "../components/ui";
import { FiSearch, FiList, FiClipboard, FiStar } from "react-icons/fi";

export default function Home() {
  return (
    <div className="space-y-14">
      <section className="rounded-[2rem] border border-emerald-200 bg-white p-10 shadow-sm">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <Badge>Currículos</Badge>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Plataforma de currículos moderna para contratar e cadastrar talentos com confiança.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Experimente uma interface clean com navegação intuitiva, validação de formulários avançada e gestão de currículos mockada com persistência no navegador.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/sistema/paginas/curriculos">
                <Button>Ver lista de currículos</Button>
              </Link>
              <Link href="/sistema/paginas/curriculos/novo">
                <Button variant="secondary">Cadastrar novo currículo</Button>
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="bg-emerald-600 text-white">
              <div className="text-sm uppercase tracking-[0.3em] text-emerald-100">UX e Acessibilidade</div>
              <p className="mt-4 text-lg font-semibold">Páginas responsivas pensadas para desktop e mobile.</p>
            </Card>
            <Card className="bg-slate-950 text-white">
              <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Formulário Dinâmico</div>
              <p className="mt-4 text-lg font-semibold">Experiências e formações podem ser adicionadas e removidas on demand.</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3 text-emerald-600">
            <FiSearch className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-slate-900">Busca em tempo real</h2>
          </div>
          <p className="mt-4 text-slate-600">Filtre currículos por nome ou cargo enquanto digita, com resultados instantâneos.</p>
        </Card>
        <Card>
          <div className="flex items-center gap-3 text-emerald-600">
            <FiList className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-slate-900">Listagem organizada</h2>
          </div>
          <p className="mt-4 text-slate-600">Cards de resumo com acesso rápido ao perfil completo de cada candidato.</p>
        </Card>
        <Card>
          <div className="flex items-center gap-3 text-emerald-600">
            <FiClipboard className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-slate-900">Validação de formulário</h2>
          </div>
          <p className="mt-4 text-slate-600">Campos obrigatórios e máscara para CPF, telefone e dados essenciais.</p>
        </Card>
      </section>

      <section className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-3 text-emerald-600">
            <FiStar className="h-5 w-5" />
            <span className="text-sm uppercase tracking-[0.3em] text-emerald-700">Design</span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">Verde, branco e cinza em um visual leve e profissional.</h2>
          <p className="mt-4 text-slate-600">A paleta foi pensada para garantir contraste e legibilidade desde a homepage até o formulário de cadastro.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-semibold text-slate-950">Experiências dinâmicas</p>
            <p className="mt-3 text-sm text-slate-600">Adicione quantas experiências e formações forem necessárias.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-semibold text-slate-950">Persistência mockada</p>
            <p className="mt-3 text-sm text-slate-600">Os currículos são salvos no localStorage para simular persistência.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
