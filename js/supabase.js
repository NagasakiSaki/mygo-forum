/**
 * Supabase client — global init
 * The SDK (supabase.min.js) sets window.supabase
 */
(function() {
  if (!window.supabase || !window.supabase.createClient) {
    console.error('Supabase SDK 未加载，请检查 supabase.min.js');
    return;
  }
  const URL = 'https://xciemvihmjbfwtslhfwq.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjaWVtdmlobWpiZnd0c2xoZndxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0NTUwMTYsImV4cCI6MjA5NjAzMTAxNn0.P8l3AXiGrz1glw22NQLiXzf9uedMF8hFd6aWUHr_F68';
  window.DB = window.supabase.createClient(URL, KEY, {
    auth: { persistSession: true, autoRefreshToken: true }
  });
  console.log('Supabase 初始化完成');
})();
