
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://acpalsoyslvtahnihnot.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFjcGFsc295c2x2dGFobmlobm90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyMDY4NDIsImV4cCI6MjA4Mzc4Mjg0Mn0.2dt71-zIiN1Dmf2C3vTNv6iCJzTYHocPbk5Ipjo4FzQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * REFINED SQL FOR SUPABASE SQL EDITOR:
 * 
 * -- 1. Create the Users table
 * CREATE TABLE IF NOT EXISTS public.users (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   name TEXT NOT NULL,
 *   phone TEXT UNIQUE NOT NULL,
 *   bike_model TEXT,
 *   average_mileage FLOAT DEFAULT 45,
 *   petrol_price FLOAT DEFAULT 105,
 *   created_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * -- 2. Create the Entries table
 * CREATE TABLE IF NOT EXISTS public.entries (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
 *   date DATE NOT NULL DEFAULT CURRENT_DATE,
 *   earnings FLOAT NOT NULL DEFAULT 0,
 *   kms_driven FLOAT NOT NULL DEFAULT 0,
 *   orders INT NOT NULL DEFAULT 0,
 *   hours_worked FLOAT NOT NULL DEFAULT 0,
 *   petrol_cost FLOAT NOT NULL DEFAULT 0,
 *   net_profit FLOAT NOT NULL DEFAULT 0,
 *   created_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * -- 3. Enable RLS and Policies
 * ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE public.entries ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Allow public access" ON public.users FOR ALL USING (true);
 * CREATE POLICY "Allow public access" ON public.entries FOR ALL USING (true);
 * 
 * -- 4. Insert Demo User
 * INSERT INTO public.users (id, name, phone, bike_model, average_mileage, petrol_price)
 * VALUES ('123e4567-e89b-12d3-a456-426614174000', 'Rajesh Kumar', '+91 9876543210', 'Hero Splendor Plus', 65, 105.5)
 * ON CONFLICT (id) DO NOTHING;
 */
