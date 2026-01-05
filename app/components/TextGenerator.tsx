'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, ResultPaper } from './styled';

export default function TextGenerator() {
  const [prompt, setPrompt] = useState('');
  const [textType, setTextType] = useState('creative');
  const [generatedText, setGeneratedText] = useState('');
  const [loading, setLoading] = useState(false);

  const textTypes = [
    { value: 'creative', label: 'Creative Writing' },
    { value: 'professional', label: 'Professional/Business' },
    { value: 'academic', label: 'Academic' },
    { value: 'marketing', label: 'Marketing Copy' },
    { value: 'technical', label: 'Technical Documentation' },
    { value: 'story', label: 'Story/Narrative' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setGeneratedText('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, textType, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedText(data.generatedText);
    } catch (error) {
      setGeneratedText(`Error: ${error instanceof Error ? error.message : 'Failed to generate text'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Sparkles size={24} />
        <Typography variant="h4" component="h2">
          Text Generator
        </Typography>
      </ComponentHeader>
      
      <FormControl fullWidth>
        <InputLabel>Text Type</InputLabel>
        <Select
          value={textType}
          onChange={(e) => setTextType(e.target.value)}
          label="Text Type"
        >
          {textTypes.map((type) => (
            <MenuItem key={type.value} value={type.value}>
              {type.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        label="What would you like to generate?"
        multiline
        rows={4}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe what you want to generate, e.g., 'A blog post about AI', 'A product description', etc."
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handleGenerate}
        disabled={loading || !prompt.trim()}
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
        {loading ? 'Generating...' : 'Generate Text'}
      </Button>

      {generatedText && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Generated Text:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {generatedText}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

