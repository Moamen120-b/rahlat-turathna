/* ============================================================================
   RAHLAT TURATHNA - BACKEND SETTINGS
   This is the only file to edit to switch the site's accounts and bookings on.

   Put the two values from your own Supabase project here:

     1. Open your project on https://supabase.com
     2. Settings -> API
     3. Copy "Project URL"          -> SUPABASE_URL
     4. Copy "anon" / "public" key  -> SUPABASE_ANON_KEY

   The anon key is meant to be public: it only lets the browser do what the
   row level security rules in supabase/schema.sql allow. Never put the
   "service_role" key here.

   Until both values are filled in, the site keeps working: browsing, the site
   pages, search and the contact form all work, and the sign-in, sign-up and
   booking screens say plainly that they are not switched on yet.

   عربي: ده الملف الوحيد اللي تعدله عشان تفعّل الحسابات والحجوزات.
   هات الـ Project URL والـ anon key من Settings -> API في مشروعك على Supabase
   وحطهم تحت. مفتاح الـ anon مفتوح للعامة بطبيعته، ومينفعش تحط مفتاح
   service_role هنا أبداً.
   ========================================================================== */

window.RAHLAT_CONFIG = {
  SUPABASE_URL: "https://wyzbgxgyonttkajteumu.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5emJneGd5b250dGthanRldW11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MjUyNjcsImV4cCI6MjExMzAwMTI2N30.dA6Uod64DmwRIVchBJ1cgD30B-aei9znYy3BkEteX6k"
};
