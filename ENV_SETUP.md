# Environment Variables Setup Guide

This guide explains how to securely store your OpenAI API key using environment variables instead of hardcoding it in `app.json`.

## Current Setup vs. Recommended Setup

### Current Setup (app.json) ❌
- API key is stored in `app.json` under `extra.openaiApiKey`
- **Pros:** Easy to set up, works immediately
- **Cons:** Key is visible in source code, included in app bundle

### Recommended Setup (.env file) ✅
- API key is stored in `.env` file
- **Pros:** More secure, not in source code, can have different keys for dev/prod
- **Cons:** Requires additional setup, need to restart dev server

## Step-by-Step Instructions

### 1. Create .env File

Create a file named `.env` in the root of your project (same directory as `package.json`):

```bash
# In your terminal, run:
touch .env
```

### 2. Add Your API Key

Open `.env` and add your OpenAI API key:

```env
EXPO_PUBLIC_OPENAI_API_KEY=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
```

**Important Notes:**
- The `.env` file is already in `.gitignore`, so it won't be committed to git
- Always use `EXPO_PUBLIC_` prefix for Expo environment variables
- Don't add quotes around the value
- Don't add spaces around the `=` sign

### 3. Verify .gitignore

Check that `.env` is in your `.gitignore` file (it already is):

```gitignore
# local env files
.env*.local
.env
```

### 4. Remove Key from app.json (Optional)

If you want to use `.env` instead of `app.json`, you can remove the key from `app.json`:

```json
{
  "expo": {
    // ... other config
    "extra": {
      // Remove openaiApiKey from here
    }
  }
}
```

The code in `lib/ai-chat.ts` and `lib/pdf-analyzer.ts` already checks both locations, so it will work with either approach.

### 5. Restart Development Server

After creating/modifying `.env`, restart your Expo dev server:

```bash
# Stop the server (Ctrl+C) and restart
npm start
```

## How It Works

The code already supports reading from `.env` files:

```typescript
// In lib/ai-chat.ts and lib/pdf-analyzer.ts
const apiKey = 
  process.env.EXPO_PUBLIC_OPENAI_API_KEY ||  // ✅ Reads from .env
  Constants.expoConfig?.extra?.openaiApiKey ||  // ✅ Reads from app.json
  (typeof process !== 'undefined' && process.env?.OPENAI_API_KEY);
```

## Security Best Practices

1. **Never commit `.env` to git** ✅ (Already in `.gitignore`)
2. **Use `.env.example` for templates** - Create a template file showing what variables are needed (without actual keys)
3. **Use different keys for dev/prod** - Create `.env.development` and `.env.production` if needed
4. **For production apps** - Consider using a backend API to proxy OpenAI requests (most secure)

## Example .env File Structure

```env
# OpenAI Configuration
EXPO_PUBLIC_OPENAI_API_KEY=sk-proj-your-key-here

# You can add other environment variables here
# EXPO_PUBLIC_OTHER_VAR=value
```

## Troubleshooting

### API key not working after creating .env?

1. Make sure the `.env` file is in the root directory (same level as `package.json`)
2. Restart your Expo dev server
3. Check that the key doesn't have quotes or spaces: `EXPO_PUBLIC_OPENAI_API_KEY=sk-...`
4. Verify the variable name matches exactly: `EXPO_PUBLIC_OPENAI_API_KEY`

### Want to use both .env and app.json?

The code checks both, so you can keep the key in `app.json` as a fallback. However, for better security, use `.env` only.

