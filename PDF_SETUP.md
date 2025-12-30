# PDF Analysis Setup Guide

This guide explains how to set up PDF analysis with Langchain in your React Native/Expo app.

## Important Note

**PDF processing with Langchain requires a backend service** because:

1. Langchain's `PDFLoader` is designed for Node.js filesystem access
2. React Native apps run in a JavaScript environment that doesn't have direct filesystem access like Node.js
3. PDF parsing libraries typically require Node.js or native modules

## Options for PDF Analysis

### Option 1: Backend API Service (Recommended)

Create a backend API (Node.js/Express, Python Flask, etc.) that:
1. Accepts PDF files via upload
2. Uses Langchain's `PDFLoader` to parse PDFs
3. Processes the content with OpenAI
4. Returns the analysis to your mobile app

**Implementation:**
```javascript
// Backend API endpoint
app.post('/api/analyze-pdf', upload.single('pdf'), async (req, res) => {
  const loader = new PDFLoader(req.file.path);
  const docs = await loader.load();
  // Process with AI and return results
});
```

### Option 2: Firebase Functions + Cloud Storage

1. Upload PDFs to Firebase Storage
2. Trigger a Cloud Function when PDF is uploaded
3. Cloud Function uses Langchain to process the PDF
4. Store results in Firestore
5. App reads results from Firestore

### Option 3: React Native PDF Parser (Limited)

Use a React Native PDF parsing library like `react-native-pdf` or `expo-document-picker` + custom parsing:

1. User selects PDF using `expo-document-picker`
2. Extract text using a React Native PDF library
3. Send text to OpenAI API directly (not using PDFLoader)
4. Get analysis back

**Example using expo-document-picker:**
```typescript
import * as DocumentPicker from 'expo-document-picker';
import { analyzePDFText } from '@/lib/pdf-analyzer';

// In your component
const pickPDF = async () => {
  const result = await DocumentPicker.getDocumentAsync({
    type: 'application/pdf',
  });
  
  if (!result.canceled && result.assets[0]) {
    // Read PDF and extract text (requires PDF parsing library)
    const pdfText = await extractTextFromPDF(result.assets[0].uri);
    const analysis = await analyzePDFText(pdfText, 'What are the key findings?');
  }
};
```

## Current Implementation

The `lib/pdf-analyzer.ts` file provides:

- `analyzePDFText()` - Analyzes already-extracted PDF text (works in mobile)
- `analyzePDFFromURI()` - Placeholder for device storage (needs backend)
- `analyzePDFFromURL()` - Placeholder for URL-based PDFs (needs backend)

## Recommended Approach

For a production app, I recommend:

1. **Use Firebase Storage** to store PDFs
2. **Create a Cloud Function** that:
   - Triggers when PDF is uploaded
   - Uses Langchain's PDFLoader to parse
   - Analyzes with OpenAI
   - Stores results in Firestore
3. **Mobile app** uploads PDFs and reads analysis results

This keeps PDF processing secure on the backend and doesn't expose your OpenAI API key to the client.

## Testing Locally

For local development/testing, you can:

1. Place PDFs in `documents/pdfs/` folder
2. Use a local Node.js script to test PDF processing
3. Once working, move to backend/cloud functions

Would you like me to create a backend API example or Firebase Cloud Function for PDF processing?

