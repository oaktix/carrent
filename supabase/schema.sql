-- Carrent Database Schema
-- Run this in your Supabase SQL editor

-- Enable extensions
create extension if not exists "pgcrypto";

-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'driver' check (role in ('driver', 'owner', 'admin', 'fleet_manager', 'super_admin', 'mechanic')),
  status text not null default 'active' check (status in ('active', 'suspended', 'pending')),
  created_at timestamptz default now()
);

-- Driver profiles
create table public.driver_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  full_name text,
  phone text,
  address text,
  driving_licence_number text,
  private_hire_badge text,
  created_at timestamptz default now()
);

-- Owner profiles
create table public.owner_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  business_name text,
  contact_email text,
  payout_account_id text,
  created_at timestamptz default now()
);

-- Verification items
create table public.verification_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  document_type text not null,
  storage_reference text,
  status text not null default 'not_submitted' check (status in ('not_submitted', 'submitted', 'under_review', 'approved', 'rejected', 'expired')),
  reviewer_id uuid references public.profiles(id),
  review_reason text,
  decision_history jsonb default '[]',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Vehicles
create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete cascade,
  make text not null,
  model text not null,
  year integer not null,
  registration_identifier text,
  mileage integer,
  colour text,
  transmission text check (transmission in ('manual', 'automatic')),
  fuel_type text check (fuel_type in ('petrol', 'diesel', 'electric', 'hybrid')),
  seating_capacity integer,
  operating_mode text not null default 'self_managed' check (operating_mode in ('self_managed', 'managed_fleet')),
  status text not null default 'draft' check (status in ('draft', 'submitted', 'under_review', 'approved', 'rejected', 'published', 'paused', 'rented', 'maintenance', 'archived')),
  rental_rate numeric not null default 0,
  billing_frequency text default 'weekly' check (billing_frequency in ('weekly', 'monthly')),
  minimum_term text,
  security_deposit numeric not null default 0,
  location text,
  insurance_expiry date,
  mot_expiry date,
  licence_expiry date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Vehicle media
create table public.vehicle_media (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  cloudinary_url text not null,
  cloudinary_public_id text,
  alt_text text,
  is_primary boolean default false,
  created_at timestamptz default now()
);

-- Vehicle listings
create table public.vehicle_listings (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  title text not null,
  description text,
  pricing jsonb default '{}',
  terms jsonb default '{}',
  marketplace_status text not null default 'draft' check (marketplace_status in ('draft', 'published', 'paused', 'archived')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Rental applications
create table public.rental_applications (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid references public.profiles(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  requested_term text,
  start_date date,
  status text not null default 'draft' check (status in ('draft', 'submitted', 'under_review', 'more_information_required', 'approved', 'rejected', 'withdrawn', 'expired', 'converted_to_rental')),
  review_reason text,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Rentals
create table public.rentals (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid references public.profiles(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  application_id uuid references public.rental_applications(id),
  status text not null default 'pending_agreement' check (status in ('pending_agreement', 'awaiting_payment', 'confirmed', 'scheduled_for_handover', 'active', 'payment_overdue', 'under_review', 'completed', 'terminated', 'cancelled')),
  start_date date not null,
  expected_end_date date,
  actual_end_date date,
  rental_term text,
  billing_frequency text,
  weekly_rate numeric,
  deposit_amount numeric,
  next_payment_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Agreement templates
create table public.agreement_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  version text not null,
  template_url text not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Rental agreements
create table public.rental_agreements (
  id uuid primary key default gen_random_uuid(),
  rental_id uuid references public.rentals(id) on delete cascade,
  template_id uuid references public.agreement_templates(id),
  template_version text not null,
  document_url text,
  signed_by_driver boolean default false,
  signed_by_owner boolean default false,
  driver_signature_timestamp timestamptz,
  owner_signature_timestamp timestamptz,
  created_at timestamptz default now()
);

-- Payments
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  rental_id uuid references public.rentals(id),
  driver_id uuid references public.profiles(id),
  stripe_payment_intent_id text unique,
  stripe_charge_id text unique,
  purpose text not null check (purpose in ('rental', 'deposit', 'refund', 'deduction')),
  amount integer not null, -- minor units
  currency text default 'gbp',
  status text not null default 'pending' check (status in ('pending', 'processing', 'succeeded', 'failed', 'cancelled', 'partially_refunded', 'refunded')),
  provider_reference text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Ledger entries (immutable financial records)
create table public.ledger_entries (
  id uuid primary key default gen_random_uuid(),
  reference_id uuid not null,
  reference_type text not null check (reference_type in ('rental', 'payment', 'deposit', 'payout', 'deduction', 'refund', 'fee')),
  amount integer not null, -- minor units
  currency text default 'gbp',
  direction text not null check (direction in ('credit', 'debit')),
  description text,
  created_at timestamptz default now(),
  created_by uuid references public.profiles(id)
);

-- Deposits
create table public.deposits (
  id uuid primary key default gen_random_uuid(),
  rental_id uuid references public.rentals(id),
  driver_id uuid references public.profiles(id),
  payment_id uuid references public.payments(id),
  amount integer not null, -- minor units
  status text not null default 'held' check (status in ('held', 'released', 'partially_deducted', 'fully_deducted')),
  release_date timestamptz,
  created_at timestamptz default now()
);

-- Payouts
create table public.payouts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id),
  stripe_transfer_id text unique,
  amount integer not null, -- minor units
  currency text default 'gbp',
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'cancelled')),
  paid_at timestamptz,
  created_at timestamptz default now()
);

-- Inspections
create table public.inspections (
  id uuid primary key default gen_random_uuid(),
  rental_id uuid references public.rentals(id),
  vehicle_id uuid references public.vehicles(id),
  inspector_id uuid references public.profiles(id),
  inspection_type text not null check (inspection_type in ('handover', 'return')),
  odometer_reading integer,
  fuel_level text,
  general_condition text,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'submitted', 'acknowledged', 'under_review', 'finalised')),
  acknowledged_by_driver boolean default false,
  acknowledged_by_representative boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Inspection items
create table public.inspection_items (
  id uuid primary key default gen_random_uuid(),
  inspection_id uuid references public.inspections(id) on delete cascade,
  item_name text not null,
  condition_notes text,
  damage_location text,
  damage_description text,
  damage_severity text check (damage_severity in ('none', 'minor', 'major', 'critical')),
  image_url text,
  created_at timestamptz default now()
);

-- Maintenance tickets
create table public.maintenance_tickets (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references public.vehicles(id),
  reporter_id uuid references public.profiles(id),
  assigned_to uuid references public.profiles(id),
  category text not null,
  description text,
  urgency text not null default 'medium' check (urgency in ('low', 'medium', 'high', 'emergency')),
  status text not null default 'reported' check (status in ('reported', 'acknowledged', 'diagnosing', 'awaiting_approval', 'scheduled', 'in_progress', 'awaiting_parts', 'completed', 'rejected', 'closed')),
  safe_to_use boolean default true,
  estimate numeric,
  approved_cost numeric,
  final_cost numeric,
  date_reported timestamptz default now(),
  date_completed timestamptz
);

-- Maintenance updates
create table public.maintenance_updates (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid references public.maintenance_tickets(id) on delete cascade,
  status text,
  notes text,
  estimate numeric,
  final_cost numeric,
  attachments jsonb default '[]',
  created_at timestamptz default now()
);

-- Notifications
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid references public.profiles(id) on delete cascade,
  type text not null,
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- Audit logs
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  target_table text,
  target_id uuid,
  before_metadata jsonb,
  after_metadata jsonb,
  created_at timestamptz default now()
);

-- Indexes for frequent queries
create index idx_profiles_role on public.profiles(role);
create index idx_vehicles_owner on public.vehicles(owner_id);
create index idx_vehicles_status on public.vehicles(status);
create index idx_rentals_driver on public.rentals(driver_id);
create index idx_rentals_vehicle on public.rentals(vehicle_id);
create index idx_rental_applications_driver on public.rental_applications(driver_id);
create index idx_rental_applications_vehicle on public.rental_applications(vehicle_id);
create index idx_payments_rental on public.payments(rental_id);
create index idx_inspections_rental on public.inspections(rental_id);
create index idx_maintenance_tickets_vehicle on public.maintenance_tickets(vehicle_id);
create index idx_notifications_recipient on public.notifications(recipient_id);
create index idx_verification_items_user on public.verification_items(user_id);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.driver_profiles enable row level security;
alter table public.owner_profiles enable row level security;
alter table public.verification_items enable row level security;
alter table public.vehicles enable row level security;
alter table public.vehicle_media enable row level security;
alter table public.vehicle_listings enable row level security;
alter table public.rental_applications enable row level security;
alter table public.rentals enable row level security;
alter table public.rental_agreements enable row level security;
alter table public.payments enable row level security;
alter table public.ledger_entries enable row level security;
alter table public.deposits enable row level security;
alter table public.payouts enable row level security;
alter table public.inspections enable row level security;
alter table public.inspection_items enable row level security;
alter table public.maintenance_tickets enable row level security;
alter table public.maintenance_updates enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- RLS Policies
-- Profiles: users can read their own profile, admins can read all
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Admins can view all profiles" on public.profiles
  for select using (exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'super_admin')));
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Vehicles: owners can manage their own, public can read published
create policy "Public can view published vehicles" on public.vehicles
  for select using (status = 'published');
create policy "Owners can manage own vehicles" on public.vehicles
  for all using (auth.uid() = owner_id);
create policy "Admins can manage all vehicles" on public.vehicles
  for all using (exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'super_admin')));

-- Rental applications: drivers can see their own, owners can see applications for their vehicles
create policy "Drivers can view own applications" on public.rental_applications
  for select using (auth.uid() = driver_id);
create policy "Owners can view applications for their vehicles" on public.rental_applications
  for select using (exists (select 1 from public.vehicles where id = vehicle_id and owner_id = auth.uid()));
create policy "Drivers can insert own applications" on public.rental_applications
  for insert with check (auth.uid() = driver_id);

-- Rentals: parties to the rental can view
create policy "Rental parties can view" on public.rentals
  for select using (auth.uid() = driver_id or auth.uid() = (select owner_id from public.vehicles where id = vehicle_id));

-- Payments: parties can view
create policy "Payment parties can view" on public.payments
  for select using (auth.uid() = driver_id or auth.uid() = (select owner_id from public.vehicles where id = (select vehicle_id from public.rentals where id = rental_id)));

-- Notifications: recipients can view their own
create policy "Users can view own notifications" on public.notifications
  for select using (auth.uid() = recipient_id);

-- Verification items: users can view their own, admins can manage
create policy "Users can view own verification items" on public.verification_items
  for select using (auth.uid() = user_id);
create policy "Admins can manage verification items" on public.verification_items
  for all using (exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'super_admin')));
