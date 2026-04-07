# FinBuddy Project Structure

Complete visual guide to the project structure.

## 📁 Directory Tree

```
finbuddy/
│
├── 📱 app/                          # Application screens
│   ├── (tabs)/                      # Tab navigation screens
│   │   ├── _layout.tsx             # Tab layout configuration
│   │   ├── index.tsx               # 🏠 Home screen (insights)
│   │   ├── chat.tsx                # 💬 AI Chat screen
│   │   ├── learn.tsx               # 📚 Learning screen
│   │   ├── insights.tsx            # 📊 Analytics screen
│   │   └── profile.tsx             # 👤 Profile screen
│   │
│   ├── _layout.tsx                 # Root layout with AuthProvider
│   ├── index.tsx                   # Splash screen
│   ├── onboarding.tsx              # Onboarding flow
│   ├── auth.tsx                    # 🔐 Authentication screen
│   └── +not-found.tsx              # 404 screen
│
├── 🎨 components/                   # Reusable UI components
│   ├── Button.tsx                  # Custom button with variants
│   ├── Card.tsx                    # Card container
│   ├── Input.tsx                   # Form input field
│   ├── GradientCard.tsx            # ✨ Gradient background card
│   └── LoadingSpinner.tsx          # ⏳ Loading indicator
│
├── 🧠 contexts/                     # React Context providers
│   └── AuthContext.tsx             # Authentication state management
│
├── 🔧 lib/                          # Core business logic
│   ├── supabase.ts                 # 🗄️ Database client & types
│   └── ai.ts                       # 🤖 AI integration (Groq/OpenRouter)
│
├── 🎨 constants/                    # Design system & constants
│   └── Colors.ts                   # Colors, spacing, typography
│
├── 📊 data/                         # Static/mock data
│   └── mockData.ts                 # Fallback data for development
│
├── 🗄️ supabase/                     # Database schema & migrations
│   ├── schema.sql                  # Complete database schema (9 tables)
│   └── seed.sql                    # Sample data for testing
│
├── 🖼️ assets/                       # Static assets
│   └── images/                     # App icons and images
│       ├── icon.png
│       └── favicon.png
│
├── 🪝 hooks/                        # Custom React hooks
│   └── useFrameworkReady.ts        # Framework initialization hook
│
├── 📚 Documentation/                # All documentation files
│   ├── README.md                   # 📄 Project overview
│   ├── QUICK_START.md              # ⚡ 5-minute setup
│   ├── SETUP.md                    # 📖 Detailed setup
│   ├── API_DOCS.md                 # 🔌 API reference
│   ├── FEATURES.md                 # ✨ Feature docs
│   ├── DEPLOYMENT.md               # 🚀 Deployment guide
│   ├── ROADMAP.md                  # 🗺️ Product roadmap
│   ├── TROUBLESHOOTING.md          # 🔧 Common issues
│   ├── CONTRIBUTING.md             # 🤝 Contribution guide
│   ├── CHANGELOG.md                # 📝 Version history
│   ├── SUMMARY.md                  # 📊 Implementation summary
│   ├── DOCS_INDEX.md               # 📑 Documentation index
│   ├── PROJECT_COMPLETE.md         # 🎉 Completion summary
│   └── PROJECT_STRUCTURE.md        # 📁 This file
│
├── ⚙️ Configuration Files/
│   ├── package.json                # Dependencies & scripts
│   ├── tsconfig.json               # TypeScript configuration
│   ├── app.json                    # Expo configuration
│   ├── .env.example                # Environment variables template
│   ├── .gitignore                  # Git ignore rules
│   ├── .prettierrc                 # Code formatting rules
│   ├── setup.sh                    # 🐧 Mac/Linux setup script
│   └── setup.bat                   # 🪟 Windows setup script
│
└── 📦 Generated/                    # Auto-generated (gitignored)
    ├── node_modules/               # Dependencies
    ├── .expo/                      # Expo cache
    └── dist/                       # Build output
```

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         FinBuddy App                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ├─────────────────────────────────┐
                              │                                 │
                    ┌─────────▼─────────┐          ┌──────────▼──────────┐
                    │   Frontend (RN)    │          │   Backend (Free!)   │
                    └─────────┬─────────┘          └──────────┬──────────┘
                              │                                 │
        ┌─────────────────────┼─────────────────────┐          │
        │                     │                     │          │
┌───────▼────────┐  ┌────────▼────────┐  ┌────────▼────────┐ │
│   UI Layer     │  │  State Layer    │  │  Logic Layer    │ │
│                │  │                 │  │                 │ │
│ • Screens      │  │ • AuthContext   │  │ • lib/supabase │ │
│ • Components   │  │ • React State   │  │ • lib/ai       │ │
│ • Animations   │  │ • Hooks         │  │ • API calls    │ │
└────────────────┘  └─────────────────┘  └────────┬────────┘ │
                                                   │          │
                                         ┌─────────▼──────────▼─────────┐
                                         │   External Services (Free)    │
                                         ├───────────────────────────────┤
                                         │ • Supabase (Database + Auth)  │
                                         │ • Groq/OpenRouter (AI)        │
                                         │ • Expo (Development)          │
                                         └───────────────────────────────┘
```

## 🔄 Data Flow

```
User Action
    │
    ▼
┌─────────────────┐
│   UI Component  │ (e.g., Chat screen)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Context/Hook   │ (e.g., useAuth)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   API Layer     │ (lib/supabase.ts, lib/ai.ts)
└────────┬────────┘
         │
         ├──────────────────┬──────────────────┐
         │                  │                  │
         ▼                  ▼                  ▼
┌────────────────┐  ┌──────────────┐  ┌──────────────┐
│   Supabase     │  │    Groq      │  │  OpenRouter  │
│   Database     │  │     AI       │  │     AI       │
└────────────────┘  └──────────────┘  └──────────────┘
```

## 📱 Screen Flow

```
┌──────────────┐
│    Splash    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Onboarding  │
└──────┬───────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐
│     Auth     │────▶│  Guest Mode  │
└──────┬───────┘     └──────┬───────┘
       │                    │
       └────────┬───────────┘
                │
                ▼
        ┌───────────────┐
        │   Main Tabs   │
        └───────┬───────┘
                │
    ┌───────────┼───────────┬───────────┬───────────┐
    │           │           │           │           │
    ▼           ▼           ▼           ▼           ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  Home  │ │  Chat  │ │ Learn  │ │Insights│ │Profile │
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘
```

## 🗄️ Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│                      Supabase Database                       │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│   profiles   │────▶│ user_preferences │     │   lessons    │
│              │     │                  │     │              │
│ • id         │     │ • user_id (FK)   │     │ • id         │
│ • name       │     │ • dark_mode      │     │ • title      │
│ • email      │     │ • notifications  │     │ • content    │
│ • goal       │     └──────────────────┘     │ • difficulty │
└──────┬───────┘                              └──────────────┘
       │
       ├──────────────────────────────────────────────────────┐
       │                                                       │
       ▼                                                       ▼
┌──────────────────┐                              ┌──────────────────┐
│ chat_messages    │                              │ user_lesson_     │
│                  │                              │    progress      │
│ • user_id (FK)   │                              │                  │
│ • message        │                              │ • user_id (FK)   │
│ • is_user        │                              │ • lesson_id (FK) │
│ • created_at     │                              │ • completed      │
└──────────────────┘                              │ • progress_%     │
                                                  └──────────────────┘
       │
       ├──────────────────────────────────────────────────────┐
       │                                                       │
       ▼                                                       ▼
┌──────────────────┐                              ┌──────────────────┐
│ user_investments │                              │ user_achievements│
│                  │                              │                  │
│ • user_id (FK)   │                              │ • user_id (FK)   │
│ • type           │                              │ • type           │
│ • name           │                              │ • title          │
│ • quantity       │                              │ • earned_at      │
└──────────────────┘                              └──────────────────┘
       │
       ▼
┌──────────────────┐                              ┌──────────────────┐
│ learning_streaks │                              │    insights      │
│                  │                              │                  │
│ • user_id (FK)   │                              │ • title          │
│ • streak_count   │                              │ • description    │
│ • longest_streak │                              │ • category       │
└──────────────────┘                              │ • priority       │
                                                  └──────────────────┘
```

## 🎨 Component Hierarchy

```
App
└── AuthProvider
    └── Stack Navigator
        ├── Splash Screen
        ├── Onboarding Screen
        ├── Auth Screen
        │   ├── Card
        │   ├── Input
        │   └── Button
        │
        └── Tab Navigator
            ├── Home Screen
            │   ├── Card
            │   ├── GradientCard
            │   └── LoadingSpinner
            │
            ├── Chat Screen
            │   ├── Card
            │   ├── Input
            │   ├── Button
            │   └── LoadingSpinner
            │
            ├── Learn Screen
            │   ├── Card
            │   ├── GradientCard
            │   └── LoadingSpinner
            │
            ├── Insights Screen
            │   ├── Card
            │   └── Button
            │
            └── Profile Screen
                ├── Card
                ├── Input
                └── Button
```

## 🔌 API Integration

```
┌─────────────────────────────────────────────────────────────┐
│                      API Layer (lib/)                        │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────┐        ┌──────────────────────────┐
│    lib/supabase.ts       │        │      lib/ai.ts           │
│                          │        │                          │
│ • createClient()         │        │ • getChatResponse()      │
│ • Database types         │        │ • getChatResponseGroq()  │
│ • Auth helpers           │        │ • generateInsight()      │
│                          │        │                          │
│ Exports:                 │        │ Exports:                 │
│ • supabase client        │        │ • AI functions           │
│ • Type definitions       │        │ • Context types          │
└────────┬─────────────────┘        └────────┬─────────────────┘
         │                                   │
         ▼                                   ▼
┌──────────────────────────┐        ┌──────────────────────────┐
│   Supabase Services      │        │    AI Services           │
│                          │        │                          │
│ • PostgreSQL Database    │        │ • Groq API               │
│ • Authentication         │        │ • OpenRouter API         │
│ • Real-time              │        │ • Llama models           │
│ • Storage (ready)        │        │                          │
└──────────────────────────┘        └──────────────────────────┘
```

## 📦 Dependencies

### Core Dependencies
```
React Native 0.81
├── Expo SDK 54
├── React 19.1
└── TypeScript 5.9

Navigation
├── Expo Router 6.0
├── React Navigation 7.0
└── React Native Screens 4.16

UI & Styling
├── React Native Reanimated 4.1
├── Expo Linear Gradient 15.0
├── Lucide React Native 0.544
└── Google Fonts (Poppins, Inter)

Backend & Data
├── Supabase JS 2.58
├── AsyncStorage 2.1
└── React Native URL Polyfill 2.0
```

## 🔐 Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                      Security Stack                          │
└─────────────────────────────────────────────────────────────┘

Application Layer
├── Environment Variables (.env)
├── API Key Protection
└── Input Validation

Authentication Layer
├── Supabase Auth
├── JWT Tokens
├── Session Management
└── Password Hashing

Database Layer
├── Row Level Security (RLS)
├── User Data Isolation
├── SQL Injection Prevention
└── Automatic Backups

Network Layer
├── HTTPS Only
├── API Rate Limiting
└── CORS Configuration
```

## 📊 File Statistics

```
Total Files: 50+
├── Source Code: 30+
│   ├── TypeScript: 25+
│   ├── SQL: 2
│   └── Config: 5+
│
├── Documentation: 15+
│   ├── Markdown: 15
│   └── Examples: Multiple
│
└── Scripts: 2
    ├── setup.sh
    └── setup.bat

Total Lines: 5,000+
├── Code: 3,000+
├── Documentation: 2,000+
└── Configuration: 500+
```

## 🎯 Key Files Reference

### Must Read
- `README.md` - Start here
- `QUICK_START.md` - Setup in 5 min
- `API_DOCS.md` - API reference

### Core Code
- `lib/supabase.ts` - Database
- `lib/ai.ts` - AI integration
- `contexts/AuthContext.tsx` - Auth

### Database
- `supabase/schema.sql` - Schema
- `supabase/seed.sql` - Sample data

### Configuration
- `.env.example` - Environment
- `package.json` - Dependencies
- `app.json` - Expo config

---

**Need help navigating?** Check [DOCS_INDEX.md](./DOCS_INDEX.md) for complete documentation index!
