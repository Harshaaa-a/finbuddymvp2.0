# FinBuddy Quick Start Guide 🚀

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo Go app on your phone (optional)

## 1. Clone & Install (1 minute)

```bash
# Clone the repository
git clone <your-repo-url>
cd finbuddy

# Install dependencies
npm install
```

## 2. Set Up Free Services (2 minutes)

### Supabase (Database)

1. Go to [supabase.com](https://supabase.com) → Sign up (free)
2. Create new project
3. Go to Settings → API
4. Copy your `URL` and `anon key`

### Groq (AI - Recommended)

1. Go to [console.groq.com](https://console.groq.com) → Sign up (free)
2. Create API key
3. Copy the key

**OR use OpenRouter:**
1. Go to [openrouter.ai](https://openrouter.ai) → Sign up
2. Get $1 free credit
3. Create API key

## 3. Configure Environment (30 seconds)

```bash
# Copy example env file
cp .env.example .env
```

Edit `.env`:
```env
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_key_here
EXPO_PUBLIC_GROQ_API_KEY=your_groq_key_here
```

## 4. Set Up Database (1 minute)

1. Open Supabase dashboard
2. Go to SQL Editor
3. Copy contents of `supabase/schema.sql`
4. Paste and run
5. Copy contents of `supabase/seed.sql`
6. Paste and run

## 5. Run the App (30 seconds)

```bash
npm run dev
```

Then:
- Press `w` for web browser
- Press `i` for iOS simulator (Mac only)
- Press `a` for Android emulator
- Scan QR code with Expo Go app

## 🎉 You're Done!

The app should now be running with:
- ✅ Real authentication
- ✅ Working AI chatbot
- ✅ Database connected
- ✅ All features enabled

## Quick Test

1. **Sign up** with any email/password
2. **Go to Chat** tab
3. **Ask:** "What is a mutual fund?"
4. **Get real AI response!** 🤖

## Common Issues

### "Cannot connect to Supabase"
- Check your `.env` file
- Restart the dev server: `npm run dev`

### "AI not responding"
- Verify Groq API key is correct
- Check you haven't exceeded rate limits

### "Database error"
- Make sure you ran both SQL files
- Check Supabase project is active

## Next Steps

- Read [SETUP.md](./SETUP.md) for detailed setup
- Check [API_DOCS.md](./API_DOCS.md) for API reference
- See [ROADMAP.md](./ROADMAP.md) for upcoming features

## Development Commands

```bash
# Start development server
npm run dev

# Type checking
npm run typecheck

# Lint code
npm run lint

# Build for web
npm run build:web
```

## Project Structure

```
finbuddy/
├── app/              # Screens
│   ├── (tabs)/      # Main app
│   └── auth.tsx     # Login/signup
├── components/      # Reusable UI
├── lib/            # Core logic
│   ├── supabase.ts # Database
│   └── ai.ts       # AI chat
├── contexts/       # State management
└── supabase/       # Database schema
```

## Key Files

- `app/(tabs)/chat.tsx` - AI chatbot
- `app/(tabs)/index.tsx` - Home screen
- `lib/ai.ts` - AI integration
- `lib/supabase.ts` - Database client
- `contexts/AuthContext.tsx` - Auth state

## Useful Links

- [Supabase Docs](https://supabase.com/docs)
- [Groq Docs](https://console.groq.com/docs)
- [Expo Docs](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)

## Need Help?

- 📖 Read the [full documentation](./SETUP.md)
- 🐛 [Report a bug](https://github.com/your-repo/issues)
- 💬 [Ask a question](https://github.com/your-repo/discussions)
- 📧 Email: support@finbuddy.app

---

**Happy coding! 🎉**
