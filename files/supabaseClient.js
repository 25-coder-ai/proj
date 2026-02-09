import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase project credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://fwqcgmiayhnyphbasvua.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3cWNnbWlheWhueXBoYmFzdnVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA2NDMwNTIsImV4cCI6MjA4NjIxOTA1Mn0.NZF4vRqJumkep5L4aAy2IVazUrxWxNueYQBzrZxUdgY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
