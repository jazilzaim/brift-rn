# PDF Documents Folder

Place PDF files in this folder for AI analysis.

## Folder Location
`/documents/pdfs/`

## Usage

### For Development/Testing

You can place PDF files in this folder for testing PDF processing in a development environment. However, note that:

1. **React Native/Expo apps cannot directly access this folder** at runtime
2. **PDF processing requires a backend service** (Node.js) to use Langchain's PDFLoader
3. For mobile apps, PDFs should be uploaded from device storage or cloud storage

### Recommended Workflow

1. **Development/Testing:**
   - Place PDFs in this folder
   - Use a Node.js backend script to process them (see `PDF_SETUP.md`)
   - Test PDF analysis functionality

2. **Production:**
   - Users upload PDFs from their device using `expo-document-picker`
   - PDFs are stored in Firebase Storage
   - Backend service (Cloud Function or API) processes PDFs
   - Results are returned to the app

## Processing PDFs

The `lib/pdf-analyzer.ts` file provides the `analyzePDFText()` function which can analyze extracted PDF text using OpenAI.

To process PDFs from this folder, you'll need a backend service. See `PDF_SETUP.md` for detailed implementation options.

## File Organization

- Drop PDF files directly in this folder
- PDFs are ignored by git (see `.gitignore`)
- Only the README.md file is tracked
