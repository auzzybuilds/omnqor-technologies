-- OMNQOR Technologies — initial schema
-- Compatible with Supabase (PostgreSQL 15+)
-- Apply via Supabase SQL editor or `supabase db push`

create extension if not exists "pgcrypto";

create type public.user_role as enum ('user', 'admin', 'moderator');
create type public.project_status as enum (
  'concept',
  'in_development',
  'internal',
  'public_beta',
  'launched',
  'archived'
);
create type public.application_status as enum (
  'new',
  'reviewing',
  'interview',
  'accepted',
  'declined'
);
create type public.contact_status as enum ('new', 'read', 'archived', 'responded');

-- users (extends auth.users when using Supabase Auth)
create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  role public.user_role not null default 'user',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.developer_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users (id) on delete cascade,
  headline text,
  bio text,
  location text,
  github_url text,
  linkedin_url text,
  portfolio_url text,
  availability text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text,
  created_at timestamptz not null default now()
);

create table public.user_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  skill_id uuid not null references public.skills (id) on delete cascade,
  proficiency smallint check (proficiency between 1 and 5),
  created_at timestamptz not null default now(),
  unique (user_id, skill_id)
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  role text not null,
  experience_level text not null,
  skills text not null,
  portfolio_url text,
  linkedin_url text,
  introduction text not null,
  motivation text not null,
  status public.application_status not null default 'new',
  internal_notes text,
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index applications_status_idx on public.applications (status);
create index applications_email_idx on public.applications (email);
create index applications_created_at_idx on public.applications (created_at desc);

create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status public.contact_status not null default 'new',
  internal_notes text,
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index contact_submissions_status_idx on public.contact_submissions (status);
create index contact_submissions_created_at_idx on public.contact_submissions (created_at desc);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  technologies text[] not null default '{}',
  status public.project_status not null default 'concept',
  cover_image text,
  is_public boolean not null default false,
  is_concept boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index projects_public_idx on public.projects (is_public, status);

create table public.project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  role text not null default 'member',
  created_at timestamptz not null default now(),
  unique (project_id, user_id)
);

create table public.project_applications (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  message text not null,
  status public.application_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, user_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  read_at timestamptz,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index notifications_user_idx on public.notifications (user_id, created_at desc);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users (id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index audit_logs_created_at_idx on public.audit_logs (created_at desc);
create index audit_logs_entity_idx on public.audit_logs (entity_type, entity_id);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger users_updated_at before update on public.users
  for each row execute function public.set_updated_at();
create trigger developer_profiles_updated_at before update on public.developer_profiles
  for each row execute function public.set_updated_at();
create trigger applications_updated_at before update on public.applications
  for each row execute function public.set_updated_at();
create trigger contact_submissions_updated_at before update on public.contact_submissions
  for each row execute function public.set_updated_at();
create trigger projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();
create trigger project_applications_updated_at before update on public.project_applications
  for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.users enable row level security;
alter table public.developer_profiles enable row level security;
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;
alter table public.applications enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.project_applications enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- Helper: check admin via users.role (never trust client claims alone)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.users u
    where u.id = auth.uid() and u.role = 'admin'
  );
$$;

-- Public read for published projects
create policy "Public can read public projects"
  on public.projects for select
  using (is_public = true);

create policy "Admins manage projects"
  on public.projects for all
  using (public.is_admin())
  with check (public.is_admin());

-- Applications: insert allowed for anon (form submissions); read/update admin only
create policy "Anyone can submit applications"
  on public.applications for insert
  with check (true);

create policy "Admins manage applications"
  on public.applications for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Anyone can submit contact"
  on public.contact_submissions for insert
  with check (true);

create policy "Admins manage contact"
  on public.contact_submissions for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Users read own profile"
  on public.users for select
  using (auth.uid() = id or public.is_admin());

create policy "Admins manage users"
  on public.users for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Users manage own developer profile"
  on public.developer_profiles for all
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

create policy "Skills are readable"
  on public.skills for select
  using (true);

create policy "Admins manage skills"
  on public.skills for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Users manage own skills"
  on public.user_skills for all
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

create policy "Users read own notifications"
  on public.notifications for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Admins read audit logs"
  on public.audit_logs for select
  using (public.is_admin());

create policy "Service inserts audit logs"
  on public.audit_logs for insert
  with check (public.is_admin() or auth.role() = 'service_role');

-- Seed skills (reference data, not fake metrics)
insert into public.skills (name, category) values
  ('TypeScript', 'Language'),
  ('Python', 'Language'),
  ('Go', 'Language'),
  ('Rust', 'Language'),
  ('React', 'Frontend'),
  ('Next.js', 'Frontend'),
  ('Node.js', 'Backend'),
  ('PostgreSQL', 'Data'),
  ('Machine Learning', 'AI'),
  ('DevOps', 'Infrastructure'),
  ('UI/UX Design', 'Design'),
  ('Product Strategy', 'Product')
on conflict (name) do nothing;

-- Demonstration concept project (explicitly marked)
insert into public.projects (
  slug, title, summary, description, technologies, status, is_public, is_concept
) values (
  'platform-foundation',
  'OMNQOR Platform Foundation',
  'Core architecture for the OMNQOR developer collaboration platform—profiles, skills, projects, and team formation.',
  'Platform Foundation is an internal concept under OMNQOR Systems. It defines the primitives for Network and future collaboration tools: developer profiles, skill graphs, project spaces, team formation, and moderation. Status: concept — not a public product release.',
  array['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
  'concept',
  true,
  true
)
on conflict (slug) do nothing;
