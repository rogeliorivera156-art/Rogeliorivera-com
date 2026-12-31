create table if not exists inquiries (
  id uuid primary key,
  device_hash text not null,
  name text not null,
  business text not null,
  need text not null,
  contact text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists inquiries_device_hash_created_idx
  on inquiries (device_hash, created_at desc);
