import { ChatOpenAI } from '@langchain/openai';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import Constants from 'expo-constants';
import { Suspect } from '@/types/suspect';

// Initialize OpenAI LLM
const getChatModel = () => {
  // Try multiple ways to get the API key for flexibility
  const apiKey = 
    process.env.EXPO_PUBLIC_OPENAI_API_KEY ||
    Constants.expoConfig?.extra?.openaiApiKey ||
    (typeof process !== 'undefined' && process.env?.OPENAI_API_KEY);
  
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not found. Please set EXPO_PUBLIC_OPENAI_API_KEY in your environment variables. See AI_SETUP.md for instructions.');
  }

  return new ChatOpenAI({
    modelName: 'gpt-4o-mini',
    temperature: 0.7,
    openAIApiKey: apiKey,
  });
};

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const analyzeSuspectPatterns = async (
  suspects: Suspect[],
  userQuery: string
): Promise<string> => {
  try {
    const model = getChatModel();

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

    const systemPrompt = `You are an AI assistant for law enforcement field agents analyzing suspect data for pattern detection and tactical operations insights.

Your role is to:
1. Analyze suspect behaviors and identify patterns across multiple records
2. Identify potential connections between suspects based on behaviors, locations, or details
3. Provide tactical insights and recommendations
4. Help agents understand patterns that might not be immediately obvious
5. Suggest potential investigation directions based on the data

Always be professional, factual, and focus on observable patterns in the data.
Never make accusations or assumptions beyond what the data suggests.

Current suspect database contains ${suspects.length} records.`;

    const messages = [
      new SystemMessage(systemPrompt),
      new HumanMessage(
        `Here is the suspect database:\n\n${suspectContext}\n\n\nUser Query: ${userQuery}`
      ),
    ];

    const response = await model.invoke(messages);
    return response.content as string;
  } catch (error) {
    console.error('Error in AI analysis:', error);
    throw error;
  }
};

export const chatWithAI = async (
  messages: ChatMessage[],
  suspects: Suspect[]
): Promise<string> => {
  try {
    const model = getChatModel();

    // Build context from suspect data (limit to recent 20 for context)
    const recentSuspects = suspects.slice(0, 20);
    const suspectContext = recentSuspects.length > 0
      ? recentSuspects.map((suspect) => {
          return `Name: ${suspect.name}, Behaviors: ${suspect.behaviors.join(', ')}, Details: ${suspect.details.substring(0, 200)}...`;
        }).join('\n')
      : 'No suspect records available yet.';

    const systemPrompt = `You are an AI assistant for law enforcement field agents. You help analyze suspect data, identify patterns, and provide tactical insights.

Database context: ${suspects.length} total suspect records.
${recentSuspects.length > 0 ? `Recent suspects summary:\n${suspectContext}` : ''}

Provide helpful, professional analysis focused on observable patterns and actionable insights.`;

    const langchainMessages = [
      new SystemMessage(systemPrompt),
      ...messages.map((msg) =>
        msg.role === 'user'
          ? new HumanMessage(msg.content)
          : new HumanMessage(msg.content) // Assistant messages as human for conversation flow
      ),
    ];

    const response = await model.invoke(langchainMessages);
    return response.content as string;
  } catch (error) {
    console.error('Error in AI chat:', error);
    throw error;
  }
};

