# FinBuddy - AI-Powered Micro-Investing Coach

A complete, production-ready mobile app frontend built with React Native and Expo.

## Features

### 1. Splash Screen
- Animated gradient background (teal → lime green)
- FinBuddy logo with smooth fade and scale animations
- Auto-redirects to onboarding after 2.5 seconds

### 2. Onboarding (3 Slides)
- Learn investing basics 💡
- Get daily financial insights 📈
- Chat with FinBuddy AI 🤖
- Skip button and pagination dots
- Smooth transitions between slides

### 3. Authentication
- Login/Signup toggle with smooth animations
- Email and password fields
- "Continue as Guest" option
- Clean card-based design

### 4. Home/Dashboard
- Personalized greeting
- 3 feature cards:
  - Chat with FinBuddy (teal)
  - Learn Finance (lime green)
  - Track Progress (green)
- Progress bar showing learning completion
- Expandable "Quick Tips" section with financial advice

### 5. Chat Screen
- Real-time chat interface with bot avatar
- Mock AI responses that rotate randomly
- User messages: right-aligned, lime background
- Bot messages: left-aligned, white background
- Auto-scroll to latest message

### 6. Learn Screen
- Grid of 6 course cards (2 per row)
- Topics: Stocks, Mutual Funds, ETFs, Risk Management, Tax Planning
- Lock icons on all courses
- "Coming Soon" modal with notification option
- Beautiful emoji icons for each topic

### 7. Insights Screen
- 3 stat cards:
  - Courses Completed: 0
  - Learning Level: Beginner
  - Time Spent: 0 hrs
- Custom bar chart showing weekly progress
- Next milestone card
- "Track Investments" button (disabled, coming soon)

### 8. Profile Screen
- User avatar and email display
- Editable name and financial goal fields
- Preferences:
  - Dark Mode toggle (UI only)
  - Notifications toggle (UI only)
- Menu items: Settings, Privacy, Help, About
- Log out button (returns to auth screen)

## Design System

### Colors
- Primary: #1F7A8C (teal blue)
- Accent: #BFDB38 (lime green)
- Background: #F9FAFB (light grey-white)
- Text: #111827 (charcoal black)
- Secondary text: #6B7280 (gray)

### Typography
- Headers: Poppins SemiBold/Bold
- Body: Inter Regular/Medium
- Clean, modern fintech aesthetic

### UI Elements
- Rounded cards (20px border radius)
- Subtle drop shadows
- Gradient CTAs (teal → lime green)
- Consistent 16-24px spacing
- Smooth fade/slide animations throughout

## Navigation

Bottom tab bar with 5 tabs:
1. Home (house icon)
2. Chat (message circle icon)
3. Learn (book icon)
4. Insights (trending up icon)
5. Profile (user icon)

## Tech Stack

- **Framework**: Expo SDK 54 with React Native
- **Navigation**: Expo Router (file-based routing)
- **Animations**: React Native Reanimated
- **Icons**: Lucide React Native
- **Fonts**: Google Fonts (Poppins & Inter)
- **Gradients**: Expo Linear Gradient
- **State**: Local state with React hooks (no backend)

## Data

All data is mock/static:
- Quick tips (3 items)
- Lessons (6 items)
- Chat responses (5 variations)
- Progress stats (mock values)
- Chart data (4 weeks)

## Ready for Integration

The app is designed to easily connect:
- Firebase (auth + lessons)
- OpenAI API (chatbot)
- Financial news APIs (insights)
- Investment platforms (Groww, Zerodha, Jar)

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for web
npm run build:web
```

## Project Structure

```
app/
├── (tabs)/           # Tab screens
│   ├── index.tsx    # Home
│   ├── chat.tsx     # Chatbot
│   ├── learn.tsx    # Lessons
│   ├── insights.tsx # Progress
│   └── profile.tsx  # Profile
├── _layout.tsx      # Root layout
├── index.tsx        # Splash screen
├── onboarding.tsx   # Onboarding
└── auth.tsx         # Login/Signup

components/
├── Button.tsx       # Reusable button
├── Card.tsx         # Card container
└── Input.tsx        # Form input

constants/
└── Colors.ts        # Design tokens

data/
└── mockData.ts      # Static data
```

## Notes

- Frontend only - no backend connections
- All interactions use local state
- No real authentication logic
- Perfect base for MVP development
- Clean, maintainable code structure
- Production-ready UI/UX
