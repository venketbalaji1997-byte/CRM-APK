# Kaarigai Designs CRM
**Where Style Meets Craftsmanship**

## Quick Setup

### 1. Add Supabase credentials
Open `src/App.js`, find and replace (~line 70):
```
const SUPABASE_URL = "https://YOUR_PROJECT_ID.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_ANON_KEY";
```

### 2. Run this SQL in Supabase once
```sql
CREATE TABLE kaarigai_store (key TEXT PRIMARY KEY, value JSONB NOT NULL);
ALTER TABLE kaarigai_store ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_access" ON kaarigai_store FOR ALL USING (true) WITH CHECK (true);
```

### 3. Deploy to Vercel
- Push to GitHub -> Import at vercel.com/new -> Deploy

## Local development
```
npm install
npm start
```
Default login: kaveri@kaarigai.com / admin123
