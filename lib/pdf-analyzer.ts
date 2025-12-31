import OpenAI from 'openai';
import Constants from 'expo-constants';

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

/**
 * Analyze PDF text content (works with pre-extracted text)
 * 
 * This function can analyze PDF text that has been extracted using any method.
 * For React Native apps, you'll need to:
 * 1. Use expo-document-picker to select PDFs
 * 2. Extract text using a PDF parsing library (or backend service)
 * 3. Pass the extracted text to this function
 * 
 * @param pdfText - Extracted text from PDF
 * @param query - User's question about the PDF
 * @returns AI analysis of the PDF content
 */
export const analyzePDFText = async (
  pdfText: string,
  query: string
): Promise<string> => {
  try {
    const client = getOpenAIClient();

    const systemPrompt = `You are an AI assistant for law enforcement field agents analyzing documents and reports.

Your role is to:
1. Analyze document content and extract relevant information
2. Identify key details, names, locations, dates, and facts
3. Provide tactical insights and recommendations
4. Summarize important findings
5. Answer questions about the document content
6. Identify patterns and connections to other information

Always be professional, factual, and focus on observable information in the document.`;

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `Document Content:\n\n${pdfText}\n\n\nUser Query: ${query}`,
        },
      ],
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'No response from AI';
  } catch (error) {
    console.error('Error analyzing PDF text:', error);
    throw error;
  }
};

/**
 * For development/testing: Process PDFs from the documents/pdfs folder
 * 
 * NOTE: This requires a Node.js backend service, not directly available in React Native.
 * 
 * To use this in development:
 * 1. Create a simple Node.js script in a backend folder
 * 2. Use PDFLoader from @langchain/community to read PDFs from documents/pdfs/
 * 3. Extract text and call analyzePDFText()
 * 
 * Example backend code:
 * ```javascript
 * import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
 * import { analyzePDFText } from './lib/pdf-analyzer';
 * 
 * const loader = new PDFLoader('documents/pdfs/example.pdf');
 * const docs = await loader.load();
 * const text = docs.map(doc => doc.pageContent).join('\n\n');
 * const analysis = await analyzePDFText(text, 'What are the key findings?');
 * ```
 */
