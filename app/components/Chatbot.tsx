'use client';

import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { getProvider } from '@/lib/get-provider';
import {
  Typography,
  TextField,
  Button,
  CircularProgress,
  Stack,
  Avatar,
} from '@mui/material';
import {
  ChatContainer,
  MessagesContainer,
  MessageBubble,
  MessageRow,
  EmptyStateContainer,
  InputRow,
} from './styled';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          })),
          provider: getProvider()
        }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Error: ${error instanceof Error ? error.message : 'Failed to get response'}` 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChatContainer>
      <Typography variant="h4" component="h2" gutterBottom>
        Chatbot
      </Typography>
      
      <MessagesContainer>
        {messages.length === 0 && (
          <EmptyStateContainer>
            Start a conversation with the AI assistant
          </EmptyStateContainer>
        )}
        <Stack spacing={2}>
          {messages.map((msg, idx) => (
            <MessageRow key={idx} alignRight={msg.role === 'user'}>
              {msg.role === 'assistant' && (
                <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                  <Bot size={20} />
                </Avatar>
              )}
              <MessageBubble elevation={1} isUser={msg.role === 'user'}>
                <Typography variant="body1">{msg.content}</Typography>
              </MessageBubble>
              {msg.role === 'user' && (
                <Avatar sx={{ bgcolor: 'grey.500', width: 32, height: 32 }}>
                  <User size={20} />
                </Avatar>
              )}
            </MessageRow>
          ))}
          {loading && (
            <MessageRow>
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                <Bot size={20} />
              </Avatar>
              <MessageBubble elevation={1}>
                <CircularProgress size={16} />
              </MessageBubble>
            </MessageRow>
          )}
        </Stack>
      </MessagesContainer>

      <InputRow>
        <TextField
          fullWidth
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your message..."
          disabled={loading}
          variant="outlined"
          size="small"
        />
        <Button
          variant="contained"
          onClick={handleSend}
          disabled={loading || !input.trim()}
          startIcon={<Send size={16} />}
        >
          Send
        </Button>
      </InputRow>
    </ChatContainer>
  );
}

