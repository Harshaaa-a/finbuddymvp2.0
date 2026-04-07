# FinBuddy Setup Guide

Complete setup instructions for the FinBuddy app with backend, database, and AI features.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase (Free Database & Auth)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Project Settings > API
4. Copy your project URL and anon key
5. Run the database schema:
   - Go to SQL Editor in Supabase dashboard
   - Copy contents of `supabase/schema.sql` and run it
   - Copy contents of `supabase/seed.sql` and run it

### 3. Set Up AI (Choose One - Both Free!)

#### Option A: Groq (Recommended - Faster & Free)

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for free account
3. Create an API key
4. Copy the key

#### Option B: OpenRouter (Alternative)

1. Go to [openrouter.ai](https://openrouter.ai)
2. Sign up and get free credits
3. Create an API key
4. Copy the key

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy from .env.example
cp .env.example .env
```

Edit `.env` and add your keys:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Use Groq (recommended)
EXPO_PUBLIC_GROQ_API_KEY=your_groq_api_key

# OR use OpenRouter
EXPO_PUBLIC_OPENROUTER_API_KEY=your_openrouter_key
```

### 5. Run the App

```bash
npm run dev
```

Then:
- Press `w` for web
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

## 📱 Features Implemented

### ✅ Frontend
- Beautiful, modern UI with animations
- 5 main screens: Home, Chat, Learn, Insights, Profile
- Responsive design
- Pull-to-refresh functionality
- Loading states and error handling

### ✅ Backend & Database (Supabase)
- User authentication (email/password)
- User profiles with preferences
- Lessons and course management
- Chat message history
- Financial insights/tips
- Investment tracking
- Achievement system
- Learning streaks
- Row Level Security (RLS) for data protection

### ✅ AI Features
- Real-time AI chatbot using Groq/OpenRouter
- Context-aware responses
- Conversation history
- Personalized financial advice
- Free tier available

## 🎨 Enhanced UI Features

### New Components
- `GradientCard` - Beautiful gradient cards
- `LoadingSpinner` - Consistent loading states
- Enhanced `Button` with loading states
- Improved animations throughout

### Design Improvements
- Better color scheme
- Smooth transitions
- Pull-to-refresh on all screens
- Real-time data updates
- Better error handling

## 🗄️ Database Schema

### Tables
- `profiles` - User profiles
- `user_preferences` - User settings
- `lessons` - Course content
- `user_lesson_progress` - Learning progress
- `chat_messages` - Chat history
- `insights` - Financial tips
- `user_investments` - Investment tracking
- `user_achievements` - Badges and achievements
- `learning_streaks` - Daily streak tracking

## 🤖 AI Configuration

The app uses Groq by default (faster and free). To switch to OpenRouter:

In `app/(tabs)/chat.tsx`, change:
```typescript
import { getChatResponseGroq } from '@/lib/ai';
// to
import { getChatResponse } from '@/lib/ai';
```

And update the function call:
```typescript
const response = await getChatResponse(userInput, {...});
```

## 🔐 Security Features

- Row Level Security (RLS) on all tables
- Secure authentication with Supabase
- API keys stored in environment variables
- User data isolation
- Automatic session management

## 📊 Data Flow

1. **Authentication**: Supabase Auth handles user signup/login
2. **Profile Creation**: Automatic profile creation on signup
3. **Data Fetching**: Real-time data from Supabase
4. **AI Chat**: Messages sent to Groq/OpenRouter API
5. **Chat History**: Saved to Supabase for persistence

## 🎯 Next Steps

### Immediate Enhancements
1. Add lesson detail pages with content
2. Implement investment tracking UI
3. Add achievement notifications
4. Create onboarding flow for new users
5. Add profile picture upload

### Advanced Features
1. Real-time stock price integration
2. Portfolio analytics
3. Push notifications
4. Social features (share achievements)
5. Gamification (points, levels)

## 🐛 Troubleshooting

### "Cannot connect to Supabase"
- Check your `.env` file has correct values
- Verify Supabase project is active
- Check internet connection

### "AI not responding"
- Verify API key is correct
- Check API quota/limits
- Try alternative AI provider

### "Database errors"
- Ensure schema.sql was run successfully
- Check RLS policies are enabled
- Verify user is authenticated

## 📚 Resources

- [Supabase Docs](https://supabase.com/docs)
- [Groq API Docs](https://console.groq.com/docs)
- [Expo Docs](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)

## 💰 Cost Breakdown (All Free!)

- **Supabase**: Free tier includes:
  - 500MB database
  - 50,000 monthly active users
  - 2GB file storage
  - Unlimited API requests

- **Groq**: Free tier includes:
  - 14,400 requests/day
  - Fast inference
  - Multiple models

- **OpenRouter**: Free tier includes:
  - $1 free credits
  - Access to free models
  - Pay-as-you-go after

- **Expo**: Free for development
- **Vercel** (optional): Free hosting for web version

## 🚀 Deployment

### Web (Vercel)
```bash
npm run build:web
# Deploy dist folder to Vercel
```

### Mobile (Expo)
```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## 📝 License

MIT License - Feel free to use for personal or commercial projects!

---

Built with ❤️ using React Native, Expo, Supabase, and Groq AI
