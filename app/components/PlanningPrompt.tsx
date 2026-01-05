'use client';

import { useState } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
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

export default function PlanningPrompt() {
  const [goal, setGoal] = useState('');
  const [timeframe, setTimeframe] = useState('short-term');
  const [plan, setPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const timeframes = [
    { value: 'short-term', label: 'Short-term (Days to Weeks)' },
    { value: 'medium-term', label: 'Medium-term (Weeks to Months)' },
    { value: 'long-term', label: 'Long-term (Months to Years)' },
  ];

  const handlePlan = async () => {
    if (!goal.trim() || loading) return;

    setLoading(true);
    setPlan('');

    try {
      const response = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, timeframe, provider: getProvider() }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setPlan(data.plan);
    } catch (error) {
      setPlan(`Error: ${error instanceof Error ? error.message : 'Failed to generate plan'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <ComponentHeader>
        <Calendar size={24} />
        <Typography variant="h4" component="h2">
          Planning Prompt
        </Typography>
      </ComponentHeader>
      
      <FormControl fullWidth>
        <InputLabel>Timeframe</InputLabel>
        <Select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          label="Timeframe"
        >
          {timeframes.map((tf) => (
            <MenuItem key={tf.value} value={tf.value}>
              {tf.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        label="Goal or Objective"
        multiline
        rows={4}
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="Describe your goal or what you want to plan for..."
        fullWidth
        variant="outlined"
      />

      <Button
        variant="contained"
        onClick={handlePlan}
        disabled={loading || !goal.trim()}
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
        {loading ? 'Planning...' : 'Generate Plan'}
      </Button>

      {plan && (
        <ResultPaper elevation={2}>
          <Typography variant="h6" gutterBottom>
            Your Plan:
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {plan}
          </Typography>
        </ResultPaper>
      )}
    </Stack>
  );
}

