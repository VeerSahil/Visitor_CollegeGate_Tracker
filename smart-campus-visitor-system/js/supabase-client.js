// Initialize Supabase client
const SUPABASE_URL = 'https://rppkymscxqzvphwfdjws.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwcGt5bXNjeHF6dnBod2ZkandzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMzkyNTIsImV4cCI6MjA4ODgxNTI1Mn0.AhSFMR7RyQKe43a_aSwbGMl79RDebblVToZljagHzhE';

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export for use in other files
window.supabaseClient = _supabase;