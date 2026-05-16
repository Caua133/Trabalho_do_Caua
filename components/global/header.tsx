import Link from "next/link";
import { FiBriefcase, FiHome, FiPlusCircle } from "react-icons/fi";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-slate-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
            <FiBriefcase className="h-5 w-5" />
          </div>
          CauaEdu Currículos
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700">
          <Link href="/" className="rounded-full border border-slate-200 px-4 py-2 transition hover:border-emerald-400 hover:text-emerald-700">
            Home
          </Link>
          <Link href="/sistema/paginas/curriculos" className="rounded-full border border-slate-200 px-4 py-2 transition hover:border-emerald-400 hover:text-emerald-700">
            Currículos
          </Link>
          <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-700">
            <FiPlusCircle className="h-4 w-4" />
            Novo
          </Link>
        </nav>
      </div>
    </header>
  );
}
