# FinBuddy Deployment Guide

Complete guide for deploying FinBuddy to production.

## 📱 Mobile Deployment

### Prerequisites

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Login to Expo:
```bash
eas login
```

3. Configure your project:
```bash
eas build:configure
```

### iOS Deployment

#### 1. Build for iOS

```bash
# Development build
eas build --platform ios --profile development

# Production build
eas build --platform ios --profile production
```

#### 2. Submit to App Store

```bash
eas submit --platform ios
```

**Requirements:**
- Apple Developer Account ($99/year)
- App Store Connect access
- App icons and screenshots
- Privacy policy URL

#### 3. TestFlight (Beta Testing)

```bash
# Build automatically goes to TestFlight
eas build --platform ios --profile production --auto-submit
```

### Android Deployment

#### 1. Build for Android

```bash
# Development build
eas build --platform android --profile development

# Production build (AAB for Play Store)
eas build --platform android --profile production
```

#### 2. Submit to Google Play

```bash
eas submit --platform android
```

**Requirements:**
- Google Play Developer Account ($25 one-time)
- App icons and screenshots
- Privacy policy URL
- Content rating questionnaire

#### 3. Internal Testing

```bash
# Build for internal testing
eas build --platform android --profile preview
```

### Build Profiles (eas.json)

Create `eas.json` in root:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "env": {
        "EXPO_PUBLIC_SUPABASE_URL": "your_dev_url",
        "EXPO_PUBLIC_SUPABASE_ANON_KEY": "your_dev_key",
        "EXPO_PUBLIC_GROQ_API_KEY": "your_groq_key"
      }
    },
    "preview": {
      "distribution": "internal",
      "env": {
        "EXPO_PUBLIC_SUPABASE_URL": "your_staging_url",
        "EXPO_PUBLIC_SUPABASE_ANON_KEY": "your_staging_key",
        "EXPO_PUBLIC_GROQ_API_KEY": "your_groq_key"
      }
    },
    "production": {
      "env": {
        "EXPO_PUBLIC_SUPABASE_URL": "your_prod_url",
        "EXPO_PUBLIC_SUPABASE_ANON_KEY": "your_prod_key",
        "EXPO_PUBLIC_GROQ_API_KEY": "your_groq_key"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your_apple_id@email.com",
        "ascAppId": "your_app_store_connect_id",
        "appleTeamId": "your_team_id"
      },
      "android": {
        "serviceAccountKeyPath": "./google-play-service-account.json",
        "track": "production"
      }
    }
  }
}
```

## 🌐 Web Deployment

### Vercel (Recommended)

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Build for Web

```bash
npm run build:web
```

#### 3. Deploy

```bash
vercel
```

Or connect GitHub repo for automatic deployments:
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure environment variables
4. Deploy!

**Environment Variables in Vercel:**
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_GROQ_API_KEY`

### Netlify

#### 1. Build

```bash
npm run build:web
```

#### 2. Deploy

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Or use Netlify's GitHub integration for automatic deployments.

### Custom Server (nginx)

#### 1. Build

```bash
npm run build:web
```

#### 2. nginx Configuration

```nginx
server {
    listen 80;
    server_name finbuddy.app;
    root /var/www/finbuddy/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 3. SSL with Let's Encrypt

```bash
sudo certbot --nginx -d finbuddy.app -d www.finbuddy.app
```

## 🗄️ Database Setup (Production)

### Supabase Production

1. **Create Production Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project for production
   - Choose region closest to users

2. **Run Migrations**
   - Copy `supabase/schema.sql` to SQL Editor
   - Execute to create tables
   - Copy `supabase/seed.sql` to add initial data
   - Execute seed data

3. **Configure RLS Policies**
   - Verify all RLS policies are enabled
   - Test with different user roles
   - Check policy performance

4. **Set Up Backups**
   - Enable automatic backups in Supabase dashboard
   - Schedule: Daily at minimum
   - Retention: 7 days (free tier)

5. **Monitor Performance**
   - Set up alerts for high usage
   - Monitor query performance
   - Optimize slow queries

### Database Migrations

Create migration files for schema changes:

```sql
-- migrations/001_add_user_settings.sql
ALTER TABLE profiles ADD COLUMN theme VARCHAR(20) DEFAULT 'light';
```

Apply migrations:
```bash
# Using Supabase CLI
supabase db push
```

## 🔐 Security Checklist

### Before Production

- [ ] All API keys in environment variables
- [ ] No hardcoded secrets in code
- [ ] RLS policies enabled on all tables
- [ ] HTTPS enabled (SSL certificate)
- [ ] Rate limiting configured
- [ ] Input validation on all forms
- [ ] SQL injection prevention (using Supabase client)
- [ ] XSS protection
- [ ] CORS properly configured
- [ ] Error messages don't leak sensitive info

### API Keys Management

**Development:**
```env
EXPO_PUBLIC_SUPABASE_URL=https://dev-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=dev_key
EXPO_PUBLIC_GROQ_API_KEY=dev_groq_key
```

**Production:**
```env
EXPO_PUBLIC_SUPABASE_URL=https://prod-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=prod_key
EXPO_PUBLIC_GROQ_API_KEY=prod_groq_key
```

## 📊 Monitoring & Analytics

### Supabase Dashboard

Monitor:
- Database size and growth
- API requests per day
- Active users
- Query performance
- Error rates

### Sentry (Error Tracking)

1. Install Sentry:
```bash
npm install @sentry/react-native
```

2. Configure:
```typescript
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'your_sentry_dsn',
  environment: process.env.NODE_ENV,
});
```

### Analytics (Optional)

Consider adding:
- Google Analytics
- Mixpanel
- Amplitude
- PostHog (open source)

## 🚀 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build:web
        env:
          EXPO_PUBLIC_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          EXPO_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.SUPABASE_KEY }}
          EXPO_PUBLIC_GROQ_API_KEY: ${{ secrets.GROQ_KEY }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📱 App Store Optimization (ASO)

### App Store (iOS)

**Required Assets:**
- App icon (1024x1024px)
- Screenshots (various sizes)
- App preview video (optional)
- Description (max 4000 characters)
- Keywords (max 100 characters)
- Privacy policy URL
- Support URL

**Tips:**
- Use relevant keywords in title
- Compelling description with benefits
- High-quality screenshots showing features
- Regular updates improve ranking

### Google Play (Android)

**Required Assets:**
- App icon (512x512px)
- Feature graphic (1024x500px)
- Screenshots (various sizes)
- Short description (80 characters)
- Full description (4000 characters)
- Privacy policy URL

**Tips:**
- Optimize for search terms
- Use all available screenshot slots
- Respond to user reviews
- Maintain high rating (4.0+)

## 🔄 Update Strategy

### Over-The-Air (OTA) Updates

Expo supports OTA updates for JavaScript changes:

```bash
# Publish update
eas update --branch production --message "Bug fixes"
```

**What can be updated OTA:**
- JavaScript code
- Assets (images, fonts)
- Configuration

**What requires new build:**
- Native code changes
- New native dependencies
- App version/build number changes

### Version Management

Use semantic versioning:
- `1.0.0` - Major release
- `1.1.0` - New features
- `1.1.1` - Bug fixes

Update in `app.json`:
```json
{
  "expo": {
    "version": "1.0.0",
    "ios": {
      "buildNumber": "1"
    },
    "android": {
      "versionCode": 1
    }
  }
}
```

## 📈 Scaling Considerations

### Database

**When to upgrade Supabase:**
- Database > 400MB (free tier is 500MB)
- > 40K monthly active users
- Need more than 2GB storage
- Require better performance

**Pro tier ($25/month):**
- 8GB database
- 100K monthly active users
- 100GB storage
- Better performance

### AI API

**Groq limits:**
- Free: 14,400 requests/day
- If exceeded, implement:
  - Request queuing
  - Response caching
  - Rate limiting per user

**Alternatives if scaling:**
- Self-hosted LLM (Ollama)
- OpenAI API (paid)
- Anthropic Claude (paid)

## 🐛 Troubleshooting Production Issues

### Common Issues

1. **App crashes on launch**
   - Check error logs in Sentry
   - Verify environment variables
   - Test on multiple devices

2. **Database connection fails**
   - Check Supabase project status
   - Verify API keys
   - Check network connectivity

3. **AI responses slow**
   - Implement loading states
   - Add timeout handling
   - Consider response caching

4. **High API costs**
   - Implement rate limiting
   - Cache responses
   - Optimize queries

## 📞 Support & Maintenance

### Post-Launch Checklist

- [ ] Monitor error rates daily
- [ ] Respond to user reviews
- [ ] Track key metrics (DAU, retention)
- [ ] Plan regular updates
- [ ] Maintain documentation
- [ ] Backup database regularly
- [ ] Test on new OS versions
- [ ] Update dependencies monthly

### Emergency Contacts

- Supabase Support: support@supabase.io
- Expo Support: support@expo.dev
- App Store: developer.apple.com/contact
- Google Play: support.google.com/googleplay

---

## 🎉 Launch Checklist

Final checks before going live:

- [ ] All features tested on iOS and Android
- [ ] Privacy policy published
- [ ] Terms of service published
- [ ] Support email set up
- [ ] Analytics configured
- [ ] Error tracking enabled
- [ ] Database backed up
- [ ] SSL certificate active
- [ ] App store assets ready
- [ ] Marketing materials prepared
- [ ] Beta testing completed
- [ ] Performance optimized
- [ ] Security audit passed

**Ready to launch! 🚀**
