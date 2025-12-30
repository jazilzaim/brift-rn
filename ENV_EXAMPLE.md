# Example: Using .env File for API Keys

## How .gitignore Protects Your API Key

The `.gitignore` file already contains rules to ignore `.env` files:

```gitignore
# In your .gitignore file (line 34-35):
# local env files
.env*.local
.env
```

This means any `.env` file you create will **NOT** be committed to git.

## Step 1: Create .env File Manually

Since `.env` files are protected, you need to create it manually. Here's what to do:

**Option A: Using Terminal**
```bash
cd /Users/jazilzaim/Desktop/Brift
echo "EXPO_PUBLIC_OPENAI_API_KEY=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" > .env
```

**Option B: Using Your Code Editor**
1. Create a new file named `.env` in the root directory (same folder as `package.json`)
2. Add this content:

```env
EXPO_PUBLIC_OPENAI_API_KEY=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
```

## Step 2: Verify .env is Ignored

Check that git ignores your `.env` file:

```bash
git status
# .env should NOT appear in the list of files
```

## Complete Example

Here's the complete structure:

**`.gitignore`** (already configured):
```gitignore
# local env files
.env*.local
.env
```

**`.env`** (you create this file):
```env
EXPO_PUBLIC_OPENAI_API_KEY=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
```

**Result:**
- ✅ `.env` file is stored locally on your computer
- ✅ `.env` file is NOT committed to git (protected by .gitignore)
- ✅ Your API key stays private
- ✅ Other developers can create their own `.env` file with their keys

## After Creating .env

1. Restart your Expo dev server:
   ```bash
   npm start
   ```

2. The code will automatically read from `.env`:
   ```typescript
   // In lib/ai-chat.ts and lib/pdf-analyzer.ts
   const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY; // ✅ Reads from .env
   ```

## Current Status

Right now, your API key is stored in `app.json`, which works but is less secure. To use `.env` instead:

1. Create `.env` file with your key (see above)
2. Optionally remove the key from `app.json` (or keep it as fallback)
3. Restart dev server

The code checks both locations, so either will work!

