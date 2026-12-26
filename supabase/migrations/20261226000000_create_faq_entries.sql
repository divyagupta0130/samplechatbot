-- Sahayak demo: FAQ table. All rows are fictional demo data.
begin;

create table public.faq_entries (
  id           bigint generated always as identity primary key,
  question     text        not null,
  answer       text        not null,
  is_published boolean     not null default false,
  created_at   timestamptz not null default now()
);

-- Lock the table: with Row Level Security on, nothing is allowed
-- unless a policy says so.
alter table public.faq_entries enable row level security;

-- Visitors may only read. Remove all other table permissions.
revoke all on table public.faq_entries from anon, authenticated;
grant select on table public.faq_entries to anon, authenticated;

-- Of the rows, visitors see only the published ones.
create policy "Public can read published FAQs"
  on public.faq_entries
  for select
  to anon, authenticated
  using (is_published = true);

insert into public.faq_entries (question, answer, is_published) values
  ('Where is my order?',
   'Demo order #DEMO-1001 is on its way and should arrive in 2 days.',
   true),
  ('How do I return an item?',
   'You can return unused items within 7 days of delivery.',
   true),
  ('When is support open?',
   'Our pretend support desk is open Monday to Friday, 9 am to 6 pm.',
   true);

commit;
