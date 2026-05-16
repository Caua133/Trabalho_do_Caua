# CauaEdu Currículos

Aplicação de currículos construída com Next.js (App Router), Tailwind CSS, React Hook Form, Yup, React Input Mask Next e Sonner.

## Funcionalidades incluídas

- Página inicial com apresentação do sistema.
- Lista de currículos com filtro em tempo real por nome ou cargo.
- Rota dinâmica de detalhes de currículo com informações completas.
- Formulário de cadastro com validação, máscaras de CPF e telefone, upload fake de imagem e campos dinâmicos.
- Persistência mockada usando `localStorage`.

## Como executar

```bash
npm install
npm run dev
```

Em seguida, abra [http://localhost:3000](http://localhost:3000).

## Estrutura principal

- `app/page.tsx` — Landing page.
- `app/sistema/paginas/curriculos/page.tsx` — Lista de currículos.
- `app/sistema/paginas/curriculos/novo/page.tsx` — Cadastro de novo currículo.
- `app/sistema/paginas/curriculos/[id]/page.tsx` — Detalhes do currículo.
- `lib/curriculos.ts` — Mock de dados e persistência local.
- `components/ui` — Componentes de interface estilo shadcn/ui.
