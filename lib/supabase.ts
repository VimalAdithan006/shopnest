import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://udasxokojygmpaokvmrt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkYXN4b2tvanlnbXBhb2t2bXJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg0OTQ2MjUsImV4cCI6MjA4NDA3MDYyNX0.KaEumq_zvgTOOZBf3R7xKdwmCgqfjKyVix22xGD1h54';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Resolves a database path to a full public URL.
 * If the path is already a full URL (starts with http), it returns it as is.
 * Otherwise, it assumes it's a path within the specified Supabase bucket.
 */
export const getPublicUrl = (path: string | undefined, bucket: string = 'products'): string => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  
  // Clean up leading slashes if any
  const cleanPath = path.startsWith('/') ? path.substring(1) : path;
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${cleanPath}`;
};
