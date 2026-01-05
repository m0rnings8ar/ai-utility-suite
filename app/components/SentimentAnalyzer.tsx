'use client';

import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, ResultPaper } from './styled';

export default function SentimentAnalyzer() {
  const [text, setText] = useState('');
  const [sentiment, setSentiment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    setSentiment('');

    try {
      const response = await fetch('/api/sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setSentiment(data.sentiment);
    } catch (error) {
      setSentiment(`Error: ${error instanceof Error ? error.message : 'Failed to analyze sentiment'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Heart size={24} />
        <Typography variant="h4" component="h2">
          Sentiment Analyzer
        </Typography>
      </ComponentHeader>
      
      <TextField
        label="Enter text to analyze sentiment"
        multiline
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text to analyze its sentiment (positive, negative, neutral)..."
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handleAnalyze}
        disabled={loading || !text.trim()}
        fullWidth
        startIcon={
          loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            <Sparkles size={20} />
          )
        }
        size="large"
      >
        {loading ? 'Analyzing...' : 'Analyze Sentiment'}
      </Button>

      {sentiment && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Sentiment Analysis:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {sentiment}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

