'use client';

import { useState } from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, ResultPaper } from './styled';

export default function Summarizer() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    setSummary('');

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setSummary(data.summary);
    } catch (error) {
      setSummary(`Error: ${error instanceof Error ? error.message : 'Failed to summarize'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <FileText size={24} />
        <Typography variant="h4" component="h2">
          Text Summarizer
        </Typography>
      </ComponentHeader>
      
      <TextField
        label="Enter text to summarize"
        multiline
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your text here..."
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handleSummarize}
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
        {loading ? 'Summarizing...' : 'Summarize'}
      </Button>

      {summary && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Summary:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {summary}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

