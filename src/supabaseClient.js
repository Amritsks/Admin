import { createClient } from '@supabase/supabase-js';

// apne Supabase project ka URL aur API Key yaha daalo
const supabaseUrl = "https://ascsaifuqtlxsmodjqxp.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzY3NhaWZ1cXRseHNtb2RqcXhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzNzM2MDMsImV4cCI6MjA3MDk0OTYwM30.mbCtr7h6zFjO--ot1HoYwAha9bsvrzVy8qcwGe-1fiU";

export const supabase = createClient(supabaseUrl, supabaseKey);
