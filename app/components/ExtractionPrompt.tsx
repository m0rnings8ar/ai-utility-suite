'use client';

import { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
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

export default function ExtractionPrompt() {
  const [text, setText] = useState('');
  const [extractionType, setExtractionType] = useState('entities');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const extractionTypes = [
    { value: 'entities', label: 'Named Entities (People, Places, Organizations)' },
    { value: 'dates', label: 'Dates and Times' },
    { value: 'numbers', label: 'Numbers and Statistics' },
    { value: 'keywords', label: 'Key Terms and Keywords' },
    { value: 'contacts', label: 'Contact Information' },
    { value: 'custom', label: 'Custom Extraction' },
  ];

  const handleExtract = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    setResult('');

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, extractionType, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data.extraction);
    } catch (error) {
      setResult(`Error: ${error instanceof Error ? error.message : 'Failed to extract data'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Search size={24} />
        <Typography variant="h4" component="h2">
          Extraction Prompt
        </Typography>
      </ComponentHeader>
      
      <FormControl fullWidth>
        <InputLabel>Extraction Type</InputLabel>
        <Select
          value={extractionType}
          onChange={(e) => setExtractionType(e.target.value)}
          label="Extraction Type"
        >
          {extractionTypes.map((type) => (
            <MenuItem key={type.value} value={type.value}>
              {type.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        label="Text to Extract From"
        multiline
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste the text you want to extract information from..."
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handleExtract}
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
        {loading ? 'Extracting...' : 'Extract Data'}
      </Button>

      {result && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Extracted Data:
          </Typography>
          <Typography
            component="pre"
            variant="body2"
            sx={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}
          >
            {result}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

