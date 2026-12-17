-- Privé — system bonów (krok 159). Uruchamiane raz na nowej bazie (np. po przeniesieniu na konto salonu).
create extension if not exists pgcrypto;

create table if not exists vouchers (
  id              uuid primary key default gen_random_uuid(),
  code            text not null unique,                       -- PRV-XXXX-XX
  kind            text not null check (kind in ('kwota', 'zabieg', 'zestaw')),
  format          text not null check (format in ('e', 'fizyczny')),
  source          text not null default 'salon' check (source in ('online', 'salon')),
  value_gr        integer not null check (value_gr > 0),      -- wartość początkowa w groszach
  balance_gr      integer not null check (balance_gr >= 0),   -- saldo do wykorzystania
  title           text not null,                              -- np. „Bon 300 zł”, „BioRePeel”, „Dzień dla siebie”
  items           jsonb not null default '[]',                -- zabiegi zestawu / zabieg: [{ "name": "...", "price_gr": 0 }]
  recipient_name  text,
  recipient_email text,
  buyer_name      text,
  buyer_email     text,
  dedication      text,
  theme           text,
  send_at         timestamptz,
  issued_at       timestamptz not null default now(),
  valid_until     timestamptz not null,
  cancelled_at    timestamptz,
  note            text,
  order_id        text,
  check (balance_gr <= value_gr)
);

create index if not exists vouchers_issued_idx on vouchers (issued_at desc);
create index if not exists vouchers_recipient_idx on vouchers (lower(recipient_name));
create index if not exists vouchers_buyer_email_idx on vouchers (lower(buyer_email));

create table if not exists voucher_events (
  id           uuid primary key default gen_random_uuid(),
  voucher_id   uuid not null references vouchers(id) on delete restrict,
  type         text not null check (type in ('wystawiony', 'realizacja', 'zmiana_zawartosci', 'korekta', 'przedluzenie', 'anulowanie')),
  amount_gr    integer,                                       -- realizacja: ile zdjęto z salda
  items_before jsonb,
  items_after  jsonb,
  note         text,
  by_name      text,                                          -- kto (konto wspólne, imię wpisane przy akcji)
  created_at   timestamptz not null default now()
);

create index if not exists voucher_events_voucher_idx on voucher_events (voucher_id, created_at);

-- prosty licznik nieudanych logowań do panelu (limit prób)
create table if not exists panel_login_attempts (
  ip         text not null,
  created_at timestamptz not null default now()
);
create index if not exists panel_login_attempts_idx on panel_login_attempts (ip, created_at);
