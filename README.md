# Smart Bookmark App

## 🚀 Overview
Smart Bookmark App is a Next.js + Supabase project that allows users to save, manage, and sync bookmarks in realtime.  
It supports Google authentication, row-level security (RLS) for privacy, and live updates across multiple sessions.

---

## 🛠️ Tech Stack
- **Frontend:** Next.js (React, TypeScript)
- **Backend:** Supabase (PostgreSQL, Realtime, Auth)
- **Deployment:** Vercel
- **Version Control:** Git + GitHub

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/bibinamt123/Smart-Bookmark-App.git
cd Smart-Bookmark-App

### 2. Install Dependencies
npm install

### 3.Environment Variables
Create a .env.local file and add:
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

### 4. Run Locally
npm run dev
Visit http://localhost:3000

🌐 Deployment (Vercel)
Push code to GitHub (main branch).
Import repo into Vercel.
Add environment variables in Vercel → Settings → Environment Variables:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

Deploy 🚀
Update Supabase Auth → URL Configuration:
Site URL → https://smartbookmarkapp-puce.vercel.app
Redirect URL → https://smartbookmarkapp-puce.vercel.app

Update Google Cloud OAuth Client:
Authorized JavaScript origins → https://smartbookmarkapp-puce.vercel.app
Authorized redirect URIs → https://smartbookmarkapp-puce.vercel.app

🛠️ Problems I Ran Into & Solutions
1. Git Errors
Problem: remote origin already exists, src refspec main does not match any.

Solution: Renamed branch to main (git branch -M main), updated remote (git remote set-url origin <repo-url>), then pushed successfully.

2. Vercel Project Naming
Problem: Vercel rejected Smart-Bookmark-App (uppercase not allowed).

Solution: Renamed project to smart-bookmark-app.

3. Build Error: supabaseUrl is required
Problem: Missing environment variables in Vercel.

Solution: Added NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel settings.

4. Authentication Redirect
Problem: After Google login, redirected to localhost:3000.

Solution: Updated Supabase Auth → Site URL and Redirect URLs to Vercel domain. Updated Google Cloud OAuth settings with Vercel domain.

5. Realtime Not Showing Tables
Problem: bookmarks table not listed in Realtime section.
Solution: Added table to supabase_realtime publication:
alter publication supabase_realtime add table public.bookmarks;

✅ Final Outcome
Live app deployed at:
https://smartbookmarkapp-puce.vercel.app
Features working:
Google login
Bookmark add/delete
Realtime sync across sessions
Privacy with RLS policies