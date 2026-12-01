-- Project inquiry submissions for the Beni studio website.
-- Public users can insert only; reading and managing messages remains private.

create table public.beni_project_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  name text not null,
  email text not null,
  project_type text not null,
  budget text,
  message text not null,
  status text not null default 'new',
  constraint beni_inquiries_name_length check (char_length(trim(name)) between 2 and 80),
  constraint beni_inquiries_email_format check (
    char_length(email) <= 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  constraint beni_inquiries_project_type_length check (char_length(trim(project_type)) between 2 and 100),
  constraint beni_inquiries_budget_length check (budget is null or char_length(budget) <= 100),
  constraint beni_inquiries_message_length check (char_length(trim(message)) between 20 and 1500),
  constraint beni_inquiries_status_valid check (status in ('new', 'in_progress', 'closed'))
);

alter table public.beni_project_inquiries enable row level security;

revoke all on table public.beni_project_inquiries from anon, authenticated;

grant insert (name, email, project_type, budget, message)
  on table public.beni_project_inquiries to anon, authenticated;

create policy "Public users can submit Beni project inquiries"
  on public.beni_project_inquiries
  for insert
  to anon, authenticated
  with check (true);

comment on table public.beni_project_inquiries is
  'Private project inquiries submitted through the Beni studio website.';
