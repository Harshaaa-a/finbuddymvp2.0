# FinBuddy - AI-Powered Micro-Investing Coach 💰🤖

A complete, production-ready mobile app with **real backend, database, and AI features** - all using **FREE services**!

## 🌟 What's New - Full Stack Implementation!

This is now a **complete full-stack application** with:
- ✅ Real authentication (Supabase)
- ✅ PostgreSQL database with 9 tables
- ✅ AI chatbot with real responses (Groq/OpenRouter)
- ✅ Chat history persistence
- ✅ User profiles and preferences
- ✅ Real-time data updates
- ✅ Investment tracking
- ✅ Achievement system
- ✅ Learning progress tracking
- ✅ All FREE to use!

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

```bash
# Mac/Linux
./setup.sh

# Windows
setup.bat
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your Supabase and AI API keys

# 3. Run the app
npm run dev
```

**📖 Documentation:**
- **[QUICK_START.md](./QUICK_START.md)** - 5-minute setup guide
- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[DOCS_INDEX.md](./DOCS_INDEX.md)** - Complete documentation index

## ✨ Features

### 🎨 Beautiful UI
- Modern, polished design with smooth animations
- Gradient cards and buttons
- Pull-to-refresh on all screens
- Loading states and error handling
- Responsive layout

### 🔐 Authentication
- Email/password signup and login
- Secure session management
- Guest mode available
- Automatic profile creation
- Password reset (coming soon)

### 💬 AI Chatbot
- **Real AI responses** using Groq (free, fast) or OpenRouter
- Context-aware conversations
- Personalized financial advice
- Chat history saved to database
- Conversation context maintained
- Supports questions about:
  - Investing basics
  - Stocks, mutual funds, ETFs
  - Risk management
  - Tax planning
  - Personal finance

### 📚 Learning Platform
- Course library with 6+ lessons
- Progress tracking per lesson
- Duration estimates
- Locked/unlocked system
- Real-time updates from database

### 📊 Insights & Analytics
- Learning statistics
- Progress charts
- Achievement tracking
- Streak counting
- Investment portfolio (coming soon)

### 👤 User Profile
- Editable profile information
- Financial goals setting
- Risk tolerance preferences
- Dark mode toggle
- Notification settings

## 🛠️ Tech Stack

### Frontend
- **React Native** - Cross-platform mobile framework
- **Expo SDK 54** - Development platform
- **Expo Router** - File-based navigation
- **React Native Reanimated** - Smooth animations
- **Lucide Icons** - Beautiful icon set
- **TypeScript** - Type safety

### Backend (All Free!)
- **Supabase** - PostgreSQL database + Auth + Storage
  - 500MB database
  - 50,000 monthly active users
  - Row Level Security (RLS)
  - Real-time subscriptions
  
### AI (Choose One - Both Free!)
- **Groq** (Recommended) - Ultra-fast inference
  - 14,400 requests/day free
  - Llama 3.1 8B model
  - Sub-second responses
  
- **OpenRouter** (Alternative)
  - $1 free credits
  - Access to multiple models
  - Llama 3.2 3B free tier

## 📁 Project Structure

```
finbuddy/
├── app/                    # Screens
│   ├── (tabs)/            # Main app tabs
│   │   ├── index.tsx      # Home (with real insights)
│   │   ├── chat.tsx       # AI Chat (real responses)
│   │   ├── learn.tsx      # Lessons (from database)
│   │   ├── insights.tsx   # Analytics
│   │   └── profile.tsx    # User profile
│   ├── auth.tsx           # Authentication
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── GradientCard.tsx   # New!
│   ├── LoadingSpinner.tsx # New!
│   └── Input.tsx
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Auth state management
├── lib/                   # Core libraries
│   ├── supabase.ts       # Database client
│   └── ai.ts             # AI integration
├── supabase/             # Database schema
│   ├── schema.sql        # Table definitions
│   └── seed.sql          # Sample data
├── constants/
│   └── Colors.ts
└── data/
    └── mockData.ts       # Fallback data
```

## 🗄️ Database Schema

### Tables
1. **profiles** - User information
2. **user_preferences** - Settings and preferences
3. **lessons** - Course content
4. **user_lesson_progress** - Learning tracking
5. **chat_messages** - Chat history
6. **insights** - Financial tips
7. **user_investments** - Portfolio tracking
8. **user_achievements** - Badges and milestones
9. **learning_streaks** - Daily activity tracking

## 🎯 Key Features Explained

### Real-Time AI Chat
- Messages sent to Groq/OpenRouter API
- Responses tailored to user's financial goals
- Conversation history maintained
- Context-aware responses
- Saved to database for persistence

### Smart Learning System
- Lessons stored in database
- Progress tracked per user
- Unlocking system based on completion
- Time tracking
- Achievement rewards

### Secure Authentication
- Supabase Auth integration
- Row Level Security (RLS)
- User data isolation
- Automatic session management
- Secure password handling

## 💰 Cost (Spoiler: It's FREE!)

| Service | Free Tier | What You Get |
|---------|-----------|--------------|
| **Supabase** | Forever Free | 500MB DB, 50K users, 2GB storage |
| **Groq** | Free | 14,400 requests/day |
| **OpenRouter** | $1 credit | Free models available |
| **Expo** | Free | Unlimited development |
| **Vercel** | Free | Web hosting |

**Total Monthly Cost: $0** 🎉

## 🚀 Deployment

### Web
```bash
npm run build:web
# Deploy to Vercel, Netlify, or any static host
```

### Mobile
```bash
# iOS
eas build --platform ios

# Android  
eas build --platform android
```

## 🔧 Configuration

### Environment Variables
```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
EXPO_PUBLIC_GROQ_API_KEY=your_groq_key
```

See [SETUP.md](./SETUP.md) for detailed configuration.

## 📚 Complete Documentation

| Document | Description |
|----------|-------------|
| **[QUICK_START.md](./QUICK_START.md)** | Get running in 5 minutes ⚡ |
| **[SETUP.md](./SETUP.md)** | Detailed setup instructions 📖 |
| **[API_DOCS.md](./API_DOCS.md)** | Complete API reference 🔌 |
| **[FEATURES.md](./FEATURES.md)** | Feature documentation ✨ |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | Production deployment 🚀 |
| **[ROADMAP.md](./ROADMAP.md)** | Product roadmap 🗺️ |
| **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** | Common issues & fixes 🔧 |
| **[CONTRIBUTING.md](./CONTRIBUTING.md)** | Contribution guide 🤝 |
| **[DOCS_INDEX.md](./DOCS_INDEX.md)** | All documentation 📑 |

## 🎯 What's Included

```
✅ Full-stack application
✅ Real authentication system
✅ PostgreSQL database (9 tables)
✅ AI chatbot with real responses
✅ Chat history persistence
✅ Learning platform
✅ User profiles & preferences
✅ Financial insights
✅ Beautiful, modern UI
✅ Comprehensive documentation (15+ files)
✅ Setup scripts (Mac/Linux/Windows)
✅ All FREE to use!
```

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

## 📄 License

MIT License - Free to use for personal and commercial projects!

## 🙏 Acknowledgments

- Built with React Native and Expo
- Database by Supabase
- AI by Groq/OpenRouter
- Icons by Lucide
- Fonts by Google Fonts

## 📞 Support

- 📖 [Documentation](./DOCS_INDEX.md)
- 🐛 [Report Bug](https://github.com/your-repo/issues)
- 💡 [Request Feature](https://github.com/your-repo/issues)
- 💬 [Discussions](https://github.com/your-repo/discussions)
- 📧 Email: support@finbuddy.app

## ⭐ Show Your Support

If you find this project helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting features
- 🤝 Contributing code
- 📢 Sharing with others

---

**Made with ❤️ for aspiring investors**

Start your investing journey today! 🚀💰

**Project Status:** ✅ Production Ready | **Version:** 1.0.0 | **Cost:** $0/month
