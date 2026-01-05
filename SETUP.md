# Quick Setup Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

**Important:** Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

## Step 3: Run the Development Server

```bash
npm run dev
```

## Step 4: Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

## 🎉 You're Ready!

The AI Utility Suite is now running with 10 powerful tools:
- Chatbot
- Summarizer
- Translator
- Reasoning Prompt
- Extraction Prompt
- Planning Prompt
- Text Generator
- Code Explainer
- Sentiment Analyzer
- Question Answering

## Troubleshooting

**Error: "Failed to generate response. Please check your API key."**
- Make sure your `.env.local` file exists and contains a valid `OPENAI_API_KEY`
- Restart the development server after adding the API key

**Port 3000 already in use?**
- Use `npm run dev -- -p 3001` to run on a different port

