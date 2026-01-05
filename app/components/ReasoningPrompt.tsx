'use client';

import { useState } from 'react';
import { Brain, Sparkles } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, ResultPaper } from './styled';

export default function ReasoningPrompt() {
  const [question, setQuestion] = useState('');
  const [reasoning, setReasoning] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReason = async () => {
    if (!question.trim() || loading) return;

    setLoading(true);
    setReasoning('');

    try {
      const response = await fetch('/api/reasoning', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setReasoning(data.reasoning);
    } catch (error) {
      setReasoning(`Error: ${error instanceof Error ? error.message : 'Failed to generate reasoning'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Brain size={24} />
        <Typography variant="h4" component="h2">
          Reasoning Prompt
        </Typography>
      </ComponentHeader>
      
      <TextField
        label="Enter a question or problem that requires step-by-step reasoning"
        multiline
        rows={4}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="e.g., How do I solve this math problem? What are the steps to achieve this goal?"
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handleReason}
        disabled={loading || !question.trim()}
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
        {loading ? 'Reasoning...' : 'Generate Reasoning'}
      </Button>

      {reasoning && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Step-by-Step Reasoning:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {reasoning}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

