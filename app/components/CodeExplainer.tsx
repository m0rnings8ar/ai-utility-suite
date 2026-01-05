'use client';

import { useState } from 'react';
import { Code, Sparkles } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, CodeInput, OutputContainer } from './styled';

export default function CodeExplainer() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('auto');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);

  const languages = [
    { value: 'auto', label: 'Auto-detect' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'go', label: 'Go' },
    { value: 'rust', label: 'Rust' },
  ];

  const handleExplain = async () => {
    if (!code.trim() || loading) return;

    setLoading(true);
    setExplanation('');

    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setExplanation(data.explanation);
    } catch (error) {
      setExplanation(`Error: ${error instanceof Error ? error.message : 'Failed to explain code'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Code size={24} />
        <Typography variant="h4" component="h2">
          Code Explainer
        </Typography>
      </ComponentHeader>
      
      <FormControl fullWidth>
        <InputLabel>Programming Language</InputLabel>
        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          label="Programming Language"
        >
          {languages.map((lang) => (
            <MenuItem key={lang.value} value={lang.value}>
              {lang.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <CodeInput>
            <TextField
              label="Code"
              multiline
              rows={12}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              fullWidth
              variant="outlined"
            />
          </CodeInput>
        </Grid>

        <Grid item xs={12} md={6}>
          <OutputContainer variant="outlined">
            {loading ? (
              <CircularProgress />
            ) : (
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {explanation || 'Explanation will appear here...'}
              </Typography>
            )}
          </OutputContainer>
        </Grid>
      </Grid>

      <Button
        variant="contained"
        onClick={handleExplain}
        disabled={loading || !code.trim()}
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
        {loading ? 'Explaining...' : 'Explain Code'}
      </Button>
    </Stack>
  );
}

