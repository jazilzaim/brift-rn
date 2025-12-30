# Quick Start: Setting Up Your API Key in .env

## The Correct Format

Your `.env` file should look like this:

```env
EXPO_PUBLIC_OPENAI_API_KEY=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
```

## Important Points

1. **Variable Name**: `EXPO_PUBLIC_OPENAI_API_KEY` (the name of the variable)
2. **Equals Sign**: `=` (connects the variable name to the value)
3. **Actual Key**: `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` (your actual API key)

## How to Create the .env File

### Option 1: Using Terminal (Mac/Linux)

Run this command in your project root:

```bash
cd /Users/jazilzaim/Desktop/Brift
echo "EXPO_PUBLIC_OPENAI_API_KEY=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" > .env
```

### Option 2: Using Your Code Editor

1. In VS Code (or your editor), create a new file
2. Name it exactly: `.env` (with the dot at the beginning)
3. Add this single line:
   ```
   EXPO_PUBLIC_OPENAI_API_KEY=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
   ```
4. Save the file

## Verify It Works

After creating `.env`:

1. **Restart your Expo dev server:**
   ```bash
   npm start
   ```

2. **Test the AI chat** - Go to the "AI Analysis" tab and ask a question

## Current Status

Right now your API key is stored in `app.json` (which works, but `.env` is more secure). The code checks both locations, so either will work!

## What .gitignore Does

The `.gitignore` file contains this line:
```
.env
```

This tells Git: "Don't track `.env` files" - so your API key stays private and won't be committed to git.

