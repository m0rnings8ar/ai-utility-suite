# AI Utility Suite

A comprehensive Next.js application featuring 10 powerful AI-powered tools for various tasks.

## 🎯 Features

This AI Utility Suite includes the following tools:

1. **Chatbot** - Interactive conversation with AI assistant
2. **Summarizer** - Summarize long texts into concise summaries
3. **Translator** - Translate text between multiple languages
4. **Reasoning Prompt** - Get step-by-step reasoning for complex questions
5. **Extraction Prompt** - Extract structured data from text (entities, dates, numbers, etc.)
6. **Planning Prompt** - Create detailed plans and strategies
7. **Text Generator** - Generate creative and professional text content
8. **Code Explainer** - Explain code in simple, understandable terms
9. **Sentiment Analyzer** - Analyze sentiment and emotional tone of text
10. **Question Answering** - Answer questions based on provided context

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. Clone or navigate to the project directory:
```bash
cd ai-utility-suite
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=your_actual_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **OpenAI API** - GPT-3.5-turbo for AI capabilities
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
ai-utility-suite/
├── app/
│   ├── api/              # API routes for each tool
│   │   ├── chat/
│   │   ├── summarize/
│   │   ├── translate/
│   │   ├── reasoning/
│   │   ├── extract/
│   │   ├── plan/
│   │   ├── generate/
│   │   ├── explain/
│   │   ├── sentiment/
│   │   └── qa/
│   ├── components/        # React components for each tool
│   ├── layout.tsx
│   └── page.tsx          # Main dashboard
├── lib/
│   └── openai.ts         # OpenAI client configuration
└── package.json
```

## 🎨 Features

- **Modern UI** - Beautiful, responsive design with dark mode support
- **Real-time Processing** - Fast AI-powered responses
- **Error Handling** - Comprehensive error handling and user feedback
- **Type Safety** - Full TypeScript support
- **Accessible** - Clean, accessible user interface

## 📝 Usage

1. Select a tool from the main dashboard
2. Enter your input (text, code, questions, etc.)
3. Click the action button to process
4. View the AI-generated results

## 🔧 Configuration

The application uses GPT-3.5-turbo by default. You can modify the model in `lib/openai.ts` if needed.

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
