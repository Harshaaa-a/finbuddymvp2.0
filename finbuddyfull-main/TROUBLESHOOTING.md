# FinBuddy Troubleshooting Guide

Common issues and their solutions.

## 🚨 Installation Issues

### "npm install" fails

**Problem:** Dependencies fail to install

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try using yarn instead
yarn install
```

### "Expo CLI not found"

**Problem:** Expo commands don't work

**Solution:**
```bash
# Install Expo CLI globally
npm install -g expo-cli

# Or use npx
npx expo start
```

## 🔐 Authentication Issues

### "Cannot sign up"

**Problem:** Signup fails with error

**Checklist:**
- [ ] Supabase URL is correct in `.env`
- [ ] Supabase anon key is correct
- [ ] Email is valid format
- [ ] Password meets requirements (6+ characters)
- [ ] Internet connection is active
- [ ] Supabase project is active

**Solution:**
```bash
# Check environment variables
cat .env

# Restart dev server
npm run dev
```

### "Session not persisting"

**Problem:** User logged out after app restart

**Solution:**
```bash
# Install async storage
npm install @react-native-async-storage/async-storage

# Clear app data and try again
# iOS: Delete app and reinstall
# Android: Clear app data in settings
```

### "Email already registered"

**Problem:** Cannot sign up with email

**Solutions:**
1. Use different email
2. Try logging in instead
3. Check Supabase dashboard for existing user
4. Use password reset (coming soon)

## 🗄️ Database Issues

### "Cannot connect to Supabase"

**Problem:** Database queries fail

**Checklist:**
- [ ] Supabase project is active
- [ ] API keys are correct
- [ ] Internet connection works
- [ ] No firewall blocking
- [ ] Project not paused (free tier)

**Solution:**
```bash
# Test connection
curl https://your-project.supabase.co/rest/v1/

# Check environment variables
echo $EXPO_PUBLIC_SUPABASE_URL
echo $EXPO_PUBLIC_SUPABASE_ANON_KEY
```

### "Row Level Security policy violation"

**Problem:** Cannot access data

**Solutions:**
1. Make sure user is logged in
2. Check RLS policies in Supabase dashboard
3. Verify user_id matches authenticated user
4. Run schema.sql again if policies missing

**Check policies:**
```sql
-- In Supabase SQL Editor
SELECT * FROM pg_policies WHERE tablename = 'profiles';
```

### "Table does not exist"

**Problem:** Database queries fail

**Solution:**
1. Go to Supabase SQL Editor
2. Copy contents of `supabase/schema.sql`
3. Paste and execute
4. Copy contents of `supabase/seed.sql`
5. Paste and execute

### "No data showing"

**Problem:** Screens are empty

**Solutions:**
1. Run seed.sql to add sample data
2. Check if user is authenticated
3. Pull to refresh
4. Check network tab for errors
5. Verify RLS policies

## 🤖 AI Issues

### "AI not responding"

**Problem:** Chat messages get no response

**Checklist:**
- [ ] API key is correct in `.env`
- [ ] Internet connection works
- [ ] Not exceeded rate limits
- [ ] API service is up

**Solution:**
```bash
# Test Groq API
curl https://api.groq.com/openai/v1/models \
  -H "Authorization: Bearer $EXPO_PUBLIC_GROQ_API_KEY"

# Check rate limits
# Groq: 14,400 requests/day
# OpenRouter: Check dashboard
```

### "AI responses are slow"

**Problem:** Takes too long to get response

**Solutions:**
1. Use Groq instead of OpenRouter (faster)
2. Check internet speed
3. Reduce conversation history length
4. Implement timeout handling

**Switch to Groq:**
```typescript
// In app/(tabs)/chat.tsx
import { getChatResponseGroq } from '@/lib/ai';
const response = await getChatResponseGroq(message);
```

### "Invalid API key"

**Problem:** AI requests fail with auth error

**Solutions:**
1. Verify API key is correct
2. Check for extra spaces in `.env`
3. Restart dev server after changing `.env`
4. Generate new API key

**Test API key:**
```bash
# Groq
curl https://api.groq.com/openai/v1/models \
  -H "Authorization: Bearer YOUR_KEY"

# OpenRouter
curl https://openrouter.ai/api/v1/models \
  -H "Authorization: Bearer YOUR_KEY"
```

### "Rate limit exceeded"

**Problem:** Too many AI requests

**Solutions:**
1. Wait for rate limit to reset
2. Implement request queuing
3. Cache responses
4. Upgrade to paid tier
5. Use alternative provider

**Rate Limits:**
- Groq Free: 14,400/day, 30/minute
- OpenRouter: Varies by model

## 📱 App Issues

### "App won't start"

**Problem:** Expo dev server fails

**Solutions:**
```bash
# Clear cache
npm run clean
npm install

# Reset Expo
expo start -c

# Check for port conflicts
lsof -i :8081
kill -9 <PID>
```

### "White screen on launch"

**Problem:** App shows blank screen

**Solutions:**
1. Check console for errors
2. Verify all imports are correct
3. Check if fonts loaded
4. Clear cache and restart

```bash
# Clear cache
expo start -c

# Check logs
expo start --dev-client
```

### "Cannot connect to Metro"

**Problem:** App can't connect to dev server

**Solutions:**
1. Check firewall settings
2. Use same WiFi network
3. Try tunnel mode: `expo start --tunnel`
4. Check IP address is correct

### "Fonts not loading"

**Problem:** Text appears in default font

**Solution:**
```bash
# Fonts should load automatically
# If not, check app/_layout.tsx

# Clear cache
expo start -c
```

## 🌐 Network Issues

### "Network request failed"

**Problem:** API calls fail

**Checklist:**
- [ ] Internet connection active
- [ ] Correct API endpoints
- [ ] No firewall blocking
- [ ] CORS configured (web only)
- [ ] API service is up

**Debug:**
```typescript
// Add logging
try {
  const response = await fetch(url);
  console.log('Response:', response);
} catch (error) {
  console.error('Network error:', error);
}
```

### "Timeout errors"

**Problem:** Requests take too long

**Solutions:**
1. Increase timeout
2. Check internet speed
3. Use faster API (Groq)
4. Implement retry logic

```typescript
// Add timeout
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 10000);

fetch(url, { signal: controller.signal })
  .finally(() => clearTimeout(timeout));
```

## 🎨 UI Issues

### "Animations not smooth"

**Problem:** Laggy animations

**Solutions:**
1. Enable Hermes (should be default)
2. Reduce animation complexity
3. Use native driver
4. Test on real device

### "Layout issues on Android"

**Problem:** UI looks wrong on Android

**Solutions:**
1. Test on multiple devices
2. Use SafeAreaView
3. Check padding/margins
4. Use Platform-specific code

```typescript
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
});
```

### "Dark mode not working"

**Problem:** Dark mode toggle doesn't work

**Note:** Dark mode UI is ready but not fully implemented yet. Coming in v1.1.0!

## 🔧 Development Issues

### "TypeScript errors"

**Problem:** Type errors in code

**Solutions:**
```bash
# Run type check
npm run typecheck

# Install types
npm install --save-dev @types/react @types/react-native

# Restart TypeScript server in VS Code
# Cmd+Shift+P > "TypeScript: Restart TS Server"
```

### "Import errors"

**Problem:** Cannot find module

**Solutions:**
1. Check file path is correct
2. Verify file exists
3. Check tsconfig.json paths
4. Restart dev server

```bash
# Clear cache
expo start -c
```

### "Hot reload not working"

**Problem:** Changes don't reflect

**Solutions:**
1. Save file (Cmd+S / Ctrl+S)
2. Shake device and reload
3. Restart dev server
4. Clear cache

```bash
expo start -c
```

## 📦 Build Issues

### "Build fails on iOS"

**Problem:** Cannot build for iOS

**Solutions:**
1. Update Xcode
2. Run `pod install` in ios folder
3. Clean build folder
4. Check provisioning profiles

```bash
cd ios
pod install
cd ..
expo run:ios
```

### "Build fails on Android"

**Problem:** Cannot build for Android

**Solutions:**
1. Update Android Studio
2. Check Java version
3. Clean gradle cache
4. Check SDK versions

```bash
cd android
./gradlew clean
cd ..
expo run:android
```

## 🐛 Common Errors

### "Invariant Violation"

**Problem:** React Native error

**Solutions:**
1. Clear cache
2. Reinstall dependencies
3. Check for circular imports
4. Update React Native

```bash
npm run reset
```

### "Unable to resolve module"

**Problem:** Import not found

**Solutions:**
1. Check file path
2. Verify file exists
3. Clear cache
4. Restart packager

```bash
expo start -c
```

### "Network error"

**Problem:** API calls fail

**Solutions:**
1. Check internet
2. Verify API endpoints
3. Check API keys
4. Test with curl

## 🔍 Debugging Tips

### Enable Debug Mode

```bash
# Start with debugging
expo start --dev-client

# View logs
expo start --dev-client --clear
```

### Check Logs

```bash
# iOS logs
npx react-native log-ios

# Android logs
npx react-native log-android

# Expo logs
expo start
```

### Use React DevTools

```bash
# Install
npm install -g react-devtools

# Run
react-devtools
```

### Network Debugging

```typescript
// Add request logging
const originalFetch = global.fetch;
global.fetch = (...args) => {
  console.log('Fetch:', args[0]);
  return originalFetch(...args);
};
```

## 📞 Getting Help

### Before Asking for Help

1. Check this troubleshooting guide
2. Search existing GitHub issues
3. Check documentation
4. Try on different device/platform
5. Clear cache and restart

### When Asking for Help

Include:
- Error message (full text)
- Steps to reproduce
- Platform (iOS/Android/Web)
- Device/OS version
- Node version: `node --version`
- Expo version: `expo --version`
- Relevant code snippet
- Screenshots if applicable

### Where to Get Help

- 📖 [Documentation](./SETUP.md)
- 🐛 [GitHub Issues](https://github.com/your-repo/issues)
- 💬 [Discussions](https://github.com/your-repo/discussions)
- 📧 Email: support@finbuddy.app
- 💬 [Expo Forums](https://forums.expo.dev)
- 💬 [Supabase Discord](https://discord.supabase.com)

## 🔄 Reset Everything

If all else fails:

```bash
# Nuclear option - reset everything
rm -rf node_modules
rm -rf .expo
rm -rf dist
rm package-lock.json
npm cache clean --force
npm install
expo start -c
```

## ✅ Verification Checklist

Use this to verify everything is working:

- [ ] App starts without errors
- [ ] Can sign up new user
- [ ] Can log in
- [ ] Chat sends messages
- [ ] AI responds to messages
- [ ] Lessons load from database
- [ ] Insights show on home screen
- [ ] Profile loads correctly
- [ ] Can update profile
- [ ] Pull to refresh works
- [ ] Can log out
- [ ] Session persists after restart

## 📊 Performance Issues

### App is slow

**Solutions:**
1. Enable Hermes
2. Optimize images
3. Reduce re-renders
4. Use React.memo
5. Implement virtualization

### High memory usage

**Solutions:**
1. Check for memory leaks
2. Unsubscribe from listeners
3. Clear unused data
4. Optimize images
5. Use pagination

### Battery drain

**Solutions:**
1. Reduce background tasks
2. Optimize API calls
3. Implement caching
4. Reduce animations
5. Use efficient queries

---

**Still having issues?**

Open an issue on GitHub with:
- Detailed description
- Steps to reproduce
- Error messages
- System information
- Screenshots

We're here to help! 🚀
