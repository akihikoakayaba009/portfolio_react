create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  images text[] not null default '{}',
  site_url text,
  source_url text,
  show_source_link boolean not null default false,
  published boolean not null default true,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_title_unique unique (title),
  constraint project_site_url_valid check (site_url is null or site_url ~ '^https?://'),
  constraint project_source_url_valid check (source_url is null or source_url ~ '^https?://')
);

alter table public.projects enable row level security;

create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (
    published = true
    or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can insert projects"
  on public.projects for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update projects"
  on public.projects for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete projects"
  on public.projects for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

insert into public.projects (
  title, description, images, site_url, source_url, show_source_link, position
) values
  ('Site para gráfica', 'Site para uma gráfica local.', array['https://i.postimg.cc/NGzDrnL7/site-grafica.png'], 'https://akihikoakayaba009.github.io/site_da_grafica/', null, false, 1),
  ('E-commerce', 'E-commerce simples.', array['https://i.postimg.cc/Sxbpy5D3/SITE-ECOMMERCE.png'], null, 'https://github.com/akihikoakayaba009/ecommerce', true, 2),
  ('Planejamento orçamentário', 'Controle de gastos mensais.', array['https://i.postimg.cc/tR3S793Z/Screenshot-2024-12-05-055942.jpg'], 'https://gastosmensais2-kvw3rkqhr.vercel.app/', 'https://github.com/akihikoakayaba009/gastos_mensais', true, 3),
  ('Pokédex', 'CRUD simples para adicionar Pokémon a uma lista.', array['https://i.postimg.cc/8cK0ZHPJ/Screenshot-2024-12-05-060819.jpg'], 'https://pokemons-rose.vercel.app/pokemons', 'https://github.com/akihikoakayaba009/pokemons', true, 4)
on conflict (title) do nothing;
