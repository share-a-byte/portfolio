create table public.bookshelf_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.bookshelf_admins enable row level security;
revoke all on public.bookshelf_admins from public, anon, authenticated;
grant select on public.bookshelf_admins to authenticated;

create policy "Admins can check their own membership"
on public.bookshelf_admins for select to authenticated
using (user_id = (select auth.uid()));

create table public.bookshelf_books (
  id text primary key check (id ~ '^OL[0-9]{1,14}W$'),
  title text not null check (length(trim(title)) between 1 and 300),
  author text not null check (length(trim(author)) between 1 and 240),
  year integer,
  isbn text check (isbn ~ '^97[89][0-9]{10}$'),
  cover integer check (cover > 0),
  colors jsonb check (
    colors is null or (
      jsonb_typeof(colors) = 'object' and colors ?& array['base','accent']
      and coalesce(colors->>'base','') ~ '^#[0-9A-Fa-f]{6}$'
      and coalesce(colors->>'accent','') ~ '^#[0-9A-Fa-f]{6}$'
    )
  ),
  added_at timestamptz not null default now()
);

alter table public.bookshelf_books enable row level security;
revoke all on public.bookshelf_books from public, anon, authenticated;
grant select on public.bookshelf_books to anon, authenticated;
grant insert, delete on public.bookshelf_books to authenticated;

create policy "Anyone can read the bookshelf"
on public.bookshelf_books for select to anon, authenticated using (true);

create policy "Only bookshelf admins can add books"
on public.bookshelf_books for insert to authenticated
with check (exists (select 1 from public.bookshelf_admins where user_id = (select auth.uid())));

create policy "Only bookshelf admins can remove books"
on public.bookshelf_books for delete to authenticated
using (exists (select 1 from public.bookshelf_admins where user_id = (select auth.uid())));
