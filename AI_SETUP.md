# AI Chat Setup Guide

The AI chat feature uses Langchain JS SDK with OpenAI to analyze suspect patterns and provide tactical insights.

## Setup Instructions

### 1. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Create a new API key
5. Copy the key (you won't be able to see it again)

### 2. Configure API Key

You have two options to set the API key:

#### Option A: Environment Variable (Recommended for Development)

Create a `.env` file in the root of your project:

```bash
EXPO_PUBLIC_OPENAI_API_KEY=your_api_key_here
```

**Note:** For Expo, you may need to install `expo-constants` and configure it, or use a package like `react-native-dotenv`. However, the simplest approach is Option B.

#### Option B: app.json Configuration (Easiest for Expo)

Add the API key to `app.json`:

```json
{
  "expo": {
    "extra": {
      "openaiApiKey": "your_api_key_here"
    }
  }
}
```

Then update `lib/ai-chat.ts` to use:

```typescript
import Constants from 'expo-constants';
const apiKey = Constants.expoConfig?.extra?.openaiApiKey;
```

#### Option C: Runtime Configuration (For Production)

For production apps, consider:
- Using environment variables in your build process
- Storing the key securely (not in the app bundle)
- Using a backend API endpoint to proxy OpenAI requests (most secure)

### 3. Install expo-constants (if using app.json method)

```bash
npm install expo-constants
```

### 4. Test the Integration

1. Start your app
2. Navigate to the "AI Analysis" tab
3. Ask a question about suspect patterns
4. The AI should analyze your suspect data and provide insights

## Features

The AI chat can:
- Analyze suspect behaviors and identify patterns
- Cross-reference multiple suspect records
- Provide tactical insights and recommendations
- Answer questions about suspect data
- Identify potential connections between suspects

## Security Note

⚠️ **Important:** Storing API keys in client-side code is not secure for production. Consider:

1. Using a backend API to proxy OpenAI requests
2. Implementing rate limiting
3. Using environment variables that aren't exposed to the client
4. Rotating API keys regularly

For development/testing, using `EXPO_PUBLIC_*` variables is fine, but for production, implement a secure backend solution.

