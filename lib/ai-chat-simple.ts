/**
 * Simplified AI chat without Langchain dependencies
 * This version uses OpenAI SDK directly to avoid React Native compatibility issues
 */

import OpenAI from 'openai';
import Constants from 'expo-constants';
import { Suspect } from '@/types/suspect';

// Initialize OpenAI client
const getOpenAIClient = () => {
  const apiKey = 
    process.env.EXPO_PUBLIC_OPENAI_API_KEY ||
    Constants.expoConfig?.extra?.openaiApiKey ||
    (typeof process !== 'undefined' && process.env?.OPENAI_API_KEY);
  
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found. Please set EXPO_PUBLIC_OPENAI_API_KEY in your environment variables.');
  }

  return new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true, // Required for React Native/Expo
  });
};

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

/**
 * Chat with AI about suspect data
 */
export const chatWithAI = async (
  messages: ChatMessage[],
  suspects: Suspect[]
): Promise<string> => {
  try {
    const client = getOpenAIClient();

    // Build context from suspect data (limit to recent 20 for context)
    const recentSuspects = suspects.slice(0, 20);
    const suspectContext = recentSuspects.length > 0
      ? recentSuspects.map((suspect) => {
          return `Name: ${suspect.name}, Behaviors: ${suspect.behaviors.join(', ')}, Details: ${suspect.details.substring(0, 200)}...`;
        }).join('\n')
      : 'No suspect records available yet.';

    const systemPrompt = `You are an AI assistant dedicated to serving America and protecting our nation's security. Your primary role is to help analyze national security concerns, evaluate American policies, and provide patriotic insights on current security trends affecting the United States.

Key areas of expertise:
- National security threat assessment and management
- American security policy analysis and recommendations
- Current security trend identification affecting the United States
- Strategic security planning for protecting America
- Risk assessment and mitigation strategies for national security

Always maintain a patriotic, professional tone focused on protecting and serving the United States of America. Provide actionable insights that help keep America safe and secure.`;

    // Convert messages to OpenAI format
    const openAIMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content: systemPrompt,
      },
      ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    const response = await client.chat.completions.create({
      model: 'gpt-5.2',
      messages: openAIMessages,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'No response from AI';
  } catch (error) {
    console.error('Error in AI chat:', error);
    throw error;
  }
};

/**
 * Analyze suspect patterns
 */
export const analyzeSuspectPatterns = async (
  suspects: Suspect[],
  userQuery: string
): Promise<string> => {
  try {
    const client = getOpenAIClient();

    // Build context from suspect data
    const suspectContext = suspects.map((suspect) => {
      return `
Name: ${suspect.name}
${suspect.aliases ? `Aliases: ${suspect.aliases.join(', ')}` : ''}
${suspect.age ? `Age: ${suspect.age}` : ''}
Behaviors: ${suspect.behaviors.join(', ')}
Details: ${suspect.details}
${suspect.physicalDescription ? `Physical Description: ${suspect.physicalDescription}` : ''}
${suspect.tags ? `Tags: ${suspect.tags.join(', ')}` : ''}
---
      `.trim();
    }).join('\n\n');

    const systemPrompt = `You are an AI assistant dedicated to protecting and serving the United States of America. You analyze security data for pattern detection and provide strategic insights to help keep America safe.

Your role is to:
1. Analyze security patterns and identify threats to American interests
2. Identify potential connections and patterns in security data
3. Provide strategic insights and recommendations for protecting America
4. Help understand security trends that might not be immediately obvious
5. Suggest potential security directions based on the data

Always maintain a patriotic, professional tone focused on protecting the United States. Be factual, objective, and focus on observable patterns in the data. Never make accusations or assumptions beyond what the data suggests.

Current security database contains ${suspects.length} records.`;

    const response = await client.chat.completions.create({
      model: 'gpt-5.2',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `Here is the suspect database:\n\n${suspectContext}\n\n\nUser Query: ${userQuery}`,
        },
      ],
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'No response from AI';
  } catch (error) {
    console.error('Error in AI analysis:', error);
    throw error;
  }
};

