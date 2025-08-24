-- Create table for blog posts
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  status text check (status in ('draft','published')) default 'draft'
);

-- Enable RLS
alter table posts enable row level security;

-- Allow read published posts to anon
create policy "Read published posts"
on posts for select
to anon
using (status = 'published');

-- Allow authenticated users to do everything
create policy "Authenticated manage posts"
on posts for all
to authenticated
using (true)
with check (true);

-- Trigger to keep updated_at fresh
create extension if not exists moddatetime with schema extensions;
create trigger handle_updated_at before update on posts
for each row execute procedure moddatetime (updated_at);
