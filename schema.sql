-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- USERS (Extends Supabase Auth users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  role text check (role in ('admin', 'parent', 'child')) default 'parent',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Trigger to create profile automatically on auth.users insert
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', coalesce(new.raw_user_meta_data->>'role', 'parent'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- SKILLS (The catalog of things kids can learn)
create table public.skills (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  category text, -- e.g., 'Chores', 'Behavior', 'Education'
  points_value integer default 10,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- USER_SKILLS (Tracking a child's progress on specific skills)
create table public.user_skills (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  skill_id uuid references public.skills(id) on delete cascade not null,
  status text check (status in ('assigned', 'in_progress', 'completed')) default 'assigned',
  assigned_by uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  completed_at timestamp with time zone,
  unique (user_id, skill_id)
);

-- REWARDS (Things kids can redeem points for)
create table public.rewards (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  points_cost integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ENROLLMENTS (Student Registration Data)
create table public.enrollments (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) on delete set null,
  student_name text not null,
  birth_date date not null,
  school text not null,
  extracurricular text not null,
  level text not null,
  parent_name text not null,
  dni text not null,
  iban text not null,
  phone text not null,
  email text not null,
  authorize_images boolean not null,
  accept_data_protection boolean not null,
  status text check (status in ('pending', 'approved', 'rejected')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;
alter table public.rewards enable row level security;
alter table public.enrollments enable row level security;

-- Basic view and edit policies (to be refined later)
create policy "Users can view their own profile" on public.profiles for select using ( auth.uid() = id );
create policy "Users can update their own profile" on public.profiles for update using ( auth.uid() = id );

create policy "Parents/Admins can view all skills" on public.skills for select to authenticated using ( true );

-- Admins can view all enrollments
create policy "Admins can view all enrollments" on public.enrollments for select using ( 
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

create policy "Parents can view their own enrollments" on public.enrollments for select using ( auth.uid() = parent_id );
create policy "Parents can insert their own enrollments" on public.enrollments for insert with check ( auth.uid() = parent_id );
