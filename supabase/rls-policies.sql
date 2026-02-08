--------------------------------------------------
-- ENABLE ROW LEVEL SECURITY
--------------------------------------------------
alter table profiles enable row level security;
alter table queries enable row level security;
alter table resources enable row level security;

--------------------------------------------------
-- PROFILES POLICIES
--------------------------------------------------
create policy "Users can view their own profile"
on profiles
for select
using (auth.uid() = id);

create policy "Users can insert their own profile"
on profiles
for insert
with check (auth.uid() = id);

--------------------------------------------------
-- QUERIES POLICIES
--------------------------------------------------
create policy "Users can view their own queries"
on queries
for select
using (auth.uid() = user_id);

create policy "Users can insert their own queries"
on queries
for insert
with check (auth.uid() = user_id);

--------------------------------------------------
-- RESOURCES POLICIES
-- Learning content is public
--------------------------------------------------
create policy "Anyone can read resources"
on resources
for select
using (true);
