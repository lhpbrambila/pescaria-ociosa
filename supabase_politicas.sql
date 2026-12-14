-- BATISFERA: confira no SQL Editor do Supabase que cada conta só enxerga o próprio save.
-- O jogo continua usando a mesma tabela e as mesmas colunas (user_id, save_data, updated_at).

-- 1) O que existe hoje:
select policyname, cmd, qual, with_check from pg_policies where tablename = 'batisfera_saves';
select relrowsecurity as rls_ligado from pg_class where oid = 'public.batisfera_saves'::regclass;

-- 2) Se o RLS estiver desligado ou sem políticas, rode o bloco abaixo.
--    Se já houver políticas mais abertas (ex.: "using (true)"), apague-as: elas se somam a estas.
-- alter table public.batisfera_saves enable row level security;
-- create policy "ler o proprio save"      on public.batisfera_saves for select using (auth.uid() = user_id);
-- create policy "criar o proprio save"    on public.batisfera_saves for insert with check (auth.uid() = user_id);
-- create policy "atualizar o proprio save" on public.batisfera_saves for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
