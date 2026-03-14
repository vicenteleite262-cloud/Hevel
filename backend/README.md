# Hevel Foundation Backend

## Setup

1. `cd backend`
2. `npm install`
3. Copie `.env.example` para `.env` e configure `DATABASE_URL`, `MP_ACCESS_TOKEN`, `STRIPE_SECRET_KEY`, etc.
4. `npm run dev`

## Endpoints

- `POST /api/contact` { name, email, subject?, message }
- `POST /api/volunteer` { name, email, area, motivation }
- `POST /api/donate` { name, email, amount, method, message? }
- `GET /api/health`
- `POST /webhook/mercadopago` (atualiza `donations.status` para `paid`)
- `POST /webhook/stripe` (atualiza `donations.status` para `paid`)
- `POST /admin/login` { token }
- `GET /admin/donations` (x-admin-token)
- `GET /admin/messages` (x-admin-token)
- `GET /admin/volunteers` (x-admin-token)

## Database setup

- Execute `backend/database/schema.sql` no Supabase para criar as tabelas.

## Recomendações

- Migrar para Supabase / PostgreSQL com tabelas:
  - `users` (admin)
  - `messages` (contato)
  - `volunteers`
  - `donations`

- Integrar Mercado Pago / Stripe para pagamentos reais.
- Implementar webhook seguro e validação extra via `zod`.
