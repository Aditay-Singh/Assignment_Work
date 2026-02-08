-- Enable UUID extension
create extension if not exists "uuid-ossp";

--------------------------------------------------
-- PROFILES TABLE
-- Stores basic user profile info
--------------------------------------------------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamp with time zone default now()
);

--------------------------------------------------
-- QUERIES TABLE
-- Stores user queries sent to Jiji
--------------------------------------------------
create table queries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  query_text text not null,
  created_at timestamp with time zone default now()
);

--------------------------------------------------
-- RESOURCES TABLE
-- Stores learning resources (PPT / Video)
--------------------------------------------------
create table resources (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  type text check (type in ('ppt', 'video')) not null,
  url text not null,
  created_at timestamp with time zone default now()
);
