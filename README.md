# InstaFixHome - TV Repair Business Website

Professional TV Repair & Service website for Bengaluru with lead capture, admin dashboard, and Telegram notifications.

## 🚀 Quick Deploy to Vercel

### Step 1: Get the Code
Download this entire project folder or push to GitHub.

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click "Add New Project"
3. Import your GitHub repository (or drag & drop the folder)
4. Add Environment Variables (see below)
5. Click "Deploy"

### Step 3: Set Up Supabase Database
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to **SQL Editor** and run the SQL from `SUPABASE_SETUP.sql`
4. Go to **Settings → API** and copy:
   - Project URL (e.g., `https://xxxxx.supabase.co`)
   - Anon public key (starts with `eyJ...`)

## 🔐 Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
TELEGRAM_BOT_TOKEN=your_bot_token (optional)
TELEGRAM_CHAT_ID=your_chat_id (optional)
ADMIN_PASSWORD=your_secure_password
```

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/route.js          # Admin login API
│   │   ├── leads/route.js         # Create & list leads
│   │   ├── leads/[id]/route.js    # Update lead status
│   │   └── notify/route.js        # Telegram notifications
│   ├── admin/page.js              # Admin dashboard
│   ├── page.js                    # Main landing page
│   ├── layout.js                  # Root layout
│   └── globals.css                # Global styles
├── components/ui/                 # shadcn components
├── lib/
│   ├── supabase.js               # Supabase client
│   └── utils.js                  # Utility functions
├── SUPABASE_SETUP.sql            # Database setup script
├── package.json
└── README.md
```

## 🔧 Local Development

```bash
# Install dependencies
yarn install

# Create .env.local file with your environment variables
cp env.example .env.local

# Run development server
yarn dev
```

## 📱 Features

- ✅ Professional landing page with all content
- ✅ Lead capture form with dropdowns
- ✅ 12 common TV issues listed
- ✅ All major TV brands supported
- ✅ 4-step service process
- ✅ FAQ section with expandable answers
- ✅ Mobile-responsive design
- ✅ Admin dashboard (password protected)
- ✅ Lead management with status toggle
- ✅ Click-to-call phone dialer
- ✅ Telegram notifications (optional)
- ✅ Supabase database integration

## 🔔 Telegram Setup (Optional)

1. Message @BotFather on Telegram
2. Send `/newbot` and follow prompts
3. Copy the bot token
4. Message @userinfobot to get your Chat ID
5. Add both to environment variables

## 📞 Contact

- Phone: +91 93532 64367
- Website: instafixhome.in

## 📄 License

© 2025 InstaFixHome. All rights reserved.
