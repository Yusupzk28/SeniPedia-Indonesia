import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Ambil URL dan Anon Key dari menu Project Settings -> API di dasbor Supabase kamu
const supabaseUrl = 'https://dcheilhybvopipxkexqh.supabase.co';
const supabaseAnonKey = 'sb_publishable_wZbjXyJLWdiG5JbbpENsfg_ghkkZ8Po';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});