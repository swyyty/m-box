create table if not exists public.profiles (
    id uuid primary key default auth.uid(),
    email text not null unique,
    display_name text,
    avatar_url text,
    created_at timestamptz default now()
);

create table if not exists public.capsules (
    id uuid primary key default gen_random_uuid(),
    author_id uuid references public.profiles (id) on delete cascade,
    audience text default 'self',
    current_theme text not null,
    target_theme text not null,
    title text not null,
    sealed boolean default false,
    open_at timestamptz,
    event_tags text[],
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create table if not exists public.entries (
    id uuid primary key default gen_random_uuid(),
    capsule_id uuid references public.capsules (id) on delete cascade,
    body text not null,
    pixabay_image_url text,
    attachment_urls text[],
    created_at timestamptz default now()
);

create table if not exists public.shares (
    id uuid primary key default gen_random_uuid(),
    capsule_id uuid references public.capsules (id) on delete cascade,
    shared_by uuid references public.profiles (id) on delete cascade,
    scope text default 'private',
    invited_profiles uuid[],
    created_at timestamptz default now()
);

create table if not exists public.reactions (
    id uuid primary key default gen_random_uuid(),
    capsule_id uuid references public.capsules (id) on delete cascade,
    author_id uuid references public.profiles (id) on delete cascade,
    reaction_type text default 'cheer',
    created_at timestamptz default now(),
    unique (capsule_id, author_id, reaction_type)
);

create table if not exists public.comments (
    id uuid primary key default gen_random_uuid(),
    capsule_id uuid references public.capsules (id) on delete cascade,
    author_id uuid references public.profiles (id) on delete cascade,
    body text not null,
    created_at timestamptz default now()
);

alter table public.capsules enable row level security;
alter table public.entries enable row level security;
alter table public.shares enable row level security;
alter table public.reactions enable row level security;
alter table public.comments enable row level security;

create policy "capsule owner read/write"
    on public.capsules
    for all
    using (auth.uid() = author_id)
    with check (auth.uid() = author_id);

create policy "shared scope read"
    on public.capsules
    for select
    using (
        exists (
            select 1
            from public.shares s
            where s.capsule_id = capsules.id
              and (
                  s.scope = 'public'
                  or (s.scope = 'friends' and auth.uid() = any(s.invited_profiles))
                  or s.shared_by = auth.uid()
              )
        )
        or auth.uid() = author_id
    );

