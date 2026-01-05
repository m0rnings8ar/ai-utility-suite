'use client';

import { useState, useEffect } from 'react';
import { Box, ToggleButton, ToggleButtonGroup, Tooltip, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

type AIProvider = 'openai' | 'gemini';

export default function AIProviderToggle() {
  const theme = useTheme();
  const [provider, setProvider] = useState<AIProvider>('openai');

  useEffect(() => {
    // Load preference from localStorage
    const savedProvider = localStorage.getItem('aiProvider') as AIProvider;
    if (savedProvider === 'openai' || savedProvider === 'gemini') {
      setProvider(savedProvider);
    }
  }, []);

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newProvider: AIProvider | null
  ) => {
    if (newProvider !== null) {
      setProvider(newProvider);
      localStorage.setItem('aiProvider', newProvider);
    }
  };

  return (
    <Tooltip title="Switch AI Provider">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography
          variant="caption"
          sx={{
            color: (theme) => theme.palette.mode === 'light' 
              ? 'rgba(0, 0, 0, 0.7)' 
              : 'rgba(255, 255, 255, 0.7)',
            fontSize: '0.75rem',
            display: { xs: 'none', sm: 'block' },
          }}
        >
          AI:
        </Typography>
        <ToggleButtonGroup
          value={provider}
          exclusive
          onChange={handleChange}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              color: (theme) => theme.palette.mode === 'light' 
                ? 'rgba(0, 0, 0, 0.7)' 
                : 'rgba(255, 255, 255, 0.7)',
              borderColor: (theme) => theme.palette.mode === 'light' 
                ? 'rgba(0, 0, 0, 0.3)' 
                : 'rgba(255, 255, 255, 0.3)',
              px: 1.5,
              py: 0.5,
              fontSize: '0.75rem',
              '&.Mui-selected': {
                color: (theme) => theme.palette.mode === 'light' 
                  ? '#000' 
                  : '#fff',
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(102, 126, 234, 0.2)' 
                  : 'rgba(102, 126, 234, 0.3)',
                borderColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(102, 126, 234, 0.4)' 
                  : 'rgba(102, 126, 234, 0.5)',
                '&:hover': {
                  backgroundColor: (theme) => theme.palette.mode === 'light' 
                    ? 'rgba(102, 126, 234, 0.3)' 
                    : 'rgba(102, 126, 234, 0.4)',
                },
              },
              '&:hover': {
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(0, 0, 0, 0.05)' 
                  : 'rgba(255, 255, 255, 0.1)',
              },
            },
          }}
        >
          <ToggleButton value="openai">OpenAI</ToggleButton>
          <ToggleButton value="gemini">Gemini</ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Tooltip>
  );
}

