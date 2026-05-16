export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} CauaEdu Currículos. Todos os direitos reservados.</p>
        <p className="text-slate-500">Projeto desenvolvido com Next.js, Tailwind CSS e React Hook Form.</p>
      </div>
    </footer>
  );
}
