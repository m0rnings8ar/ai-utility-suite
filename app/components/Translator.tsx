'use client';

import { useState } from 'react';
import { Languages, ArrowRightLeft } from 'lucide-react';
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
  IconButton,
  CircularProgress,
  Stack,
} from '@mui/material';
import { ComponentHeader, OutputContainer } from './styled';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ar', name: 'Arabic' },
  { code: 'ru', name: 'Russian' },
  { code: 'hi', name: 'Hindi' },
];

export default function Translator() {
  const [text, setText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    setTranslation('');

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, sourceLang, targetLang, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setTranslation(data.translation);
    } catch (error) {
      setTranslation(`Error: ${error instanceof Error ? error.message : 'Failed to translate'}`);
    } finally {
      setLoading(false);
    }
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setText(translation);
    setTranslation(text);
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Languages size={24} />
        <Typography variant="h4" component="h2">
          Translator
        </Typography>
      </ComponentHeader>
      
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>From</InputLabel>
            <Select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              label="From"
            >
              {languages.map((lang) => (
                <MenuItem key={lang.code} value={lang.code}>
                  {lang.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Stack direction="row" spacing={1}>
            <FormControl fullWidth>
              <InputLabel>To</InputLabel>
              <Select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                label="To"
              >
                {languages.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <IconButton
              onClick={swapLanguages}
              title="Swap languages"
              sx={{ alignSelf: 'flex-end', mb: 0.5 }}
            >
              <ArrowRightLeft size={20} />
            </IconButton>
          </Stack>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Source Text"
            multiline
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to translate..."
            fullWidth
            variant="outlined"
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <OutputContainer variant="outlined">
            {loading ? (
              <CircularProgress />
            ) : (
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {translation || 'Translation will appear here...'}
              </Typography>
            )}
          </OutputContainer>
        </Grid>
      </Grid>

      <Button
        variant="contained"
        onClick={handleTranslate}
        disabled={loading || !text.trim()}
        fullWidth
        startIcon={
          loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            <Languages size={20} />
          )
        }
        size="large"
      >
        {loading ? 'Translating...' : 'Translate'}
      </Button>
    </Stack>
  );
}

