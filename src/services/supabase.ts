import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://dhopvhtilaycdvbvwnbs.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRob3B2aHRpbGF5Y2R2YnZ3bmJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0MzUwNjUsImV4cCI6MjA5NjAxMTA2NX0.woKkax9Pawa8lG3FkcqnPtj3-snLuyrgV4KWBr9E1RU";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);