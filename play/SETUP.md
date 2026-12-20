# Daily Torque: static site

Files in this folder:

- `index.html`: the whole game (55 engineering prompts, typo fixing, streaks, score card, creator kit at `#creator`).
- `config.js`: live data settings. Empty means the game runs on its own.
- `shearpoint-mark.svg`: the Shearpoint logo mark, used as the icon.

Deploy: copy the folder as `play/` in the Shearpoint site repo, so it is served at `/play/`. The header and footer link to `../` (the Shearpoint home page). Nothing needs a Claude account, a sign-up or a build step.

## Turning on rankings and real rarity (optional, free)

Until `config.js` is filled in, rarity is the built-in estimate and there are no rankings. To switch on live data with Supabase's free plan:

1. Sign up at supabase.com and create a new project (free plan).
2. Open **SQL Editor**, paste the SQL below and run it.
3. Open **Project Settings > API**. Copy the **Project URL** and the **anon public** key into `config.js`.
4. Redeploy. Each finished dig then saves the 5 answers and depth (no names), and the page shows "3rd of 12 players today". Once 10 players have answered a prompt that day, rarity comes from what they typed. An answer that isn't on the list counts once 2 other players gave the same one.

```sql
create table public.plays (
  id bigserial primary key,
  day int not null,
  player text not null,
  answers text[] not null,
  meters int not null,
  created_at timestamptz not null default now(),
  unique (day, player)
);

alter table public.plays enable row level security;

create policy "anyone can read plays"
  on public.plays for select using (true);

create policy "anyone can add one play"
  on public.plays for insert
  with check (
    meters between 0 and 1000
    and array_length(answers, 1) = 5
    and char_length(player) <= 64
  );

create index plays_day_idx on public.plays (day);
```

Things to know:

- The anon key is meant to be public, and the policies above only allow reading and adding plays, not editing or deleting them.
- A determined person could still post fake scores, because there are no accounts. That's fine for a launch. If cheating becomes a problem, the next step is a small server function that checks answers before saving.
- The free plan pauses a project after a week with no activity. Daily players keep it awake.
