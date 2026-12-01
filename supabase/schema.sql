-- StopJudol: skema Supabase. Jalankan di Dashboard > SQL Editor, lalu jalankan seed.sql.

-- Progres belajar per pengguna (1 baris per user)
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  pre     int[],
  post    int[],
  read    int[] not null default '{}',
  sim     int  check (sim  between 0 and 100),
  kuis    int  check (kuis between 0 and 100),
  cerita  text,
  updated_at timestamptz not null default now()
);

-- Konten yang dikelola admin lewat Table Editor
create table if not exists public.berita (
  id bigint generated always as identity primary key,
  urutan int not null,
  tanggal text not null,
  judul text not null,
  ringkasan text not null,
  sumber text not null,
  url text not null
);
create table if not exists public.angka (
  id bigint generated always as identity primary key,
  urutan int not null,
  nilai text not null,
  label text not null
);
create table if not exists public.kamus (
  id bigint generated always as identity primary key,
  urutan int not null,
  istilah text not null,
  arti text not null
);
create table if not exists public.tanya (
  id bigint generated always as identity primary key,
  urutan int not null,
  pertanyaan text not null,
  jawaban text not null
);

-- updated_at otomatis
create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists progress_updated on public.progress;
create trigger progress_updated before update on public.progress
  for each row execute function public.set_updated_at();

-- Row Level Security: wajib, karena anon key ada di kode publik
alter table public.progress enable row level security;
alter table public.berita   enable row level security;
alter table public.angka    enable row level security;
alter table public.kamus    enable row level security;
alter table public.tanya    enable row level security;

-- Progres: tiap user hanya akses barisnya sendiri
drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
drop policy if exists "progress_delete_own" on public.progress;
create policy "progress_select_own" on public.progress for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "progress_insert_own" on public.progress for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "progress_update_own" on public.progress for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "progress_delete_own" on public.progress for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Konten: semua orang boleh baca, tidak ada yang boleh tulis dari browser
-- (admin mengubah lewat Dashboard, yang memakai role service dan melewati RLS)
drop policy if exists "berita_read" on public.berita;
drop policy if exists "angka_read"  on public.angka;
drop policy if exists "kamus_read"  on public.kamus;
drop policy if exists "tanya_read"  on public.tanya;
create policy "berita_read" on public.berita for select to anon, authenticated using (true);
create policy "angka_read"  on public.angka  for select to anon, authenticated using (true);
create policy "kamus_read"  on public.kamus  for select to anon, authenticated using (true);
create policy "tanya_read"  on public.tanya  for select to anon, authenticated using (true);

-- ===== Tahap 2: soal, kuis, simulasi, cerita, materi =====
create table if not exists public.dimensi (
  id bigint generated always as identity primary key,
  urutan int not null,            -- urutan = indeks dimensi di soal_tes.dimensi (mulai dari 1)
  nama text not null
);
create table if not exists public.soal_tes (
  id bigint generated always as identity primary key,
  urutan int not null,
  dimensi int not null,           -- indeks 0-based ke dimensi (urutan - 1)
  pertanyaan text not null,
  opsi text[] not null,
  benar int not null              -- indeks 0-based di dalam opsi
);
create table if not exists public.kuis (
  id bigint generated always as identity primary key,
  urutan int not null,
  pernyataan text not null,
  fakta boolean not null,
  penjelasan text not null
);
create table if not exists public.simulasi (
  id bigint generated always as identity primary key,
  urutan int not null,
  pengirim text not null,
  isi text not null,
  modus boolean not null,
  penjelasan text not null
);
-- Simpul cerita bercabang. Kode berawalan "x" = akhir cerita.
-- pilihan: [["label","kode_tujuan"], ...]
create table if not exists public.cerita (
  kode text primary key,
  urutan int not null,
  teks text not null,
  pilihan jsonb not null default '[]',
  akhir boolean not null default false,
  baik boolean,
  umpan_balik text
);
-- isi = HTML. Hanya admin yang bisa menulis (lihat RLS), jadi aman dirender apa adanya.
create table if not exists public.materi (
  id bigint generated always as identity primary key,
  urutan int not null,
  judul text not null,
  isi text not null
);

alter table public.dimensi  enable row level security;
alter table public.soal_tes enable row level security;
alter table public.kuis     enable row level security;
alter table public.simulasi enable row level security;
alter table public.cerita   enable row level security;
alter table public.materi   enable row level security;

drop policy if exists "dimensi_read"  on public.dimensi;
drop policy if exists "soal_tes_read" on public.soal_tes;
drop policy if exists "kuis_read"     on public.kuis;
drop policy if exists "simulasi_read" on public.simulasi;
drop policy if exists "cerita_read"   on public.cerita;
drop policy if exists "materi_read"   on public.materi;
create policy "dimensi_read"  on public.dimensi  for select to anon, authenticated using (true);
create policy "soal_tes_read" on public.soal_tes for select to anon, authenticated using (true);
create policy "kuis_read"     on public.kuis     for select to anon, authenticated using (true);
create policy "simulasi_read" on public.simulasi for select to anon, authenticated using (true);
create policy "cerita_read"   on public.cerita   for select to anon, authenticated using (true);
create policy "materi_read"   on public.materi   for select to anon, authenticated using (true);
