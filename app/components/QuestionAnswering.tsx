'use client';

import { useState } from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, ResultPaper } from './styled';

export default function QuestionAnswering() {
  const [context, setContext] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnswer = async () => {
    if (!context.trim() || !question.trim() || loading) return;

    setLoading(true);
    setAnswer('');

    try {
      const response = await fetch('/api/qa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, question, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setAnswer(data.answer);
    } catch (error) {
      setAnswer(`Error: ${error instanceof Error ? error.message : 'Failed to answer question'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <HelpCircle size={24} />
        <Typography variant="h4" component="h2">
          Question Answering
        </Typography>
      </ComponentHeader>
      
      <TextField
        label="Context / Source Material"
        multiline
        rows={8}
        value={context}
        onChange={(e) => setContext(e.target.value)}
        placeholder="Paste the text or context that contains the information to answer questions from..."
        fullWidth
        variant="outlined"
      />

      <TextField
        label="Question"
        multiline
        rows={3}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Enter your question..."
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handleAnswer}
        disabled={loading || !context.trim() || !question.trim()}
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
        {loading ? 'Answering...' : 'Get Answer'}
      </Button>

      {answer && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Answer:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {answer}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

