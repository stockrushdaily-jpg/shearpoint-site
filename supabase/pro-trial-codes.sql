-- Shearpoint: 7-day Pro trial codes (server side).
-- Run once in Supabase > SQL Editor. The code check happens here in the database,
-- not in the page, so nobody can skip it by editing the site.
--
-- BEFORE RUNNING: this file assumes the plan lives in public.sp_accounts(user_id uuid, plan text).
-- To check, run:  select pg_get_functiondef('public.sp_admin_set_plan'::regproc);
-- and replace every "sp_accounts" / "plan" below with the table and column that function updates.

create table if not exists public.sp_trial_codes (
  code        text primary key,            -- stored upper case
  days        int  not null default 7 check (days between 1 and 30),
  max_uses    int  not null default 500,
  uses        int  not null default 0,
  expires_at  timestamptz,                 -- last day the code can be redeemed
  active      boolean not null default true
);

create table if not exists public.sp_trial_redemptions (
  user_id     uuid primary key references auth.users(id) on delete cascade,  -- one trial per account
  code        text not null references public.sp_trial_codes(code),
  pro_until   timestamptz not null,
  ended       boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table public.sp_trial_codes enable row level security;        -- no policies: only the functions below touch it
alter table public.sp_trial_redemptions enable row level security;
create policy "read own trial" on public.sp_trial_redemptions for select using (auth.uid() = user_id);

-- Redeem a code for the signed-in account. Returns when Pro ends.
create or replace function public.sp_redeem_trial(p_code text)
returns timestamptz
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c   public.sp_trial_codes%rowtype;
  current_plan text;
  until timestamptz;
begin
  if uid is null then raise exception 'Sign in first.'; end if;
  select * into c from public.sp_trial_codes where code = upper(trim(p_code)) for update;
  if not found or not c.active or (c.expires_at is not null and now() > c.expires_at) then
    raise exception 'That code isn''t valid.';
  end if;
  if c.uses >= c.max_uses then raise exception 'That code has been used up.'; end if;
  if exists (select 1 from public.sp_trial_redemptions where user_id = uid) then
    raise exception 'This account already used a trial.';
  end if;
  select plan into current_plan from public.sp_accounts where user_id = uid;
  if current_plan = 'pro' then raise exception 'You already have Pro.'; end if;
  until := now() + make_interval(days => c.days);
  insert into public.sp_trial_redemptions (user_id, code, pro_until) values (uid, c.code, until);
  update public.sp_trial_codes set uses = uses + 1 where code = c.code;
  update public.sp_accounts set plan = 'pro' where user_id = uid;
  if not found then raise exception 'Your account isn''t set up yet. Start one practice interview, then try again.'; end if;
  return until;
end $$;

-- Put finished trials back on Free. Only touches accounts whose Pro came from a trial.
create or replace function public.sp_end_trials()
returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  with done as (
    update public.sp_trial_redemptions set ended = true
    where not ended and pro_until <= now()
    returning user_id
  )
  update public.sp_accounts a set plan = 'free' from done where a.user_id = done.user_id and a.plan = 'pro';
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.sp_end_trials() from public, anon, authenticated;
grant execute on function public.sp_redeem_trial(text) to authenticated;

-- Run the clean-up every hour (turn on pg_cron under Database > Extensions first).
select cron.schedule('sp-end-trials', '7 * * * *', 'select public.sp_end_trials()');

-- The code for the Instagram "comment MOCK" offer: 7 days of Pro, 500 uses, until Jan 31, 2027.
insert into public.sp_trial_codes (code, days, max_uses, expires_at)
values ('MOCKPRO', 7, 500, '2027-02-01T00:00:00Z')
on conflict (code) do nothing;
