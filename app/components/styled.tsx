'use client';

import { styled } from '@mui/material/styles';
import { Box, Card, Typography, Paper, AppBar } from '@mui/material';

export const MainContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: theme.palette.mode === 'light'
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)'
    : 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #1a1a2e 100%)',
  backgroundSize: '400% 400%',
  animation: 'gradientShift 15s ease infinite',
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(4),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: theme.palette.mode === 'light'
      ? 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)'
      : 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
  '@keyframes gradientShift': {
    '0%': { backgroundPosition: '0% 50%' },
    '50%': { backgroundPosition: '100% 50%' },
    '100%': { backgroundPosition: '0% 50%' },
  },
}));

export const HeaderContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(6),
  textAlign: 'center',
  position: 'relative',
  zIndex: 1,
  paddingTop: theme.spacing(4),
}));

export const TitleTypography = styled(Typography)(({ theme }) => ({
  fontSize: theme.breakpoints.down('md') ? '2.5rem' : '4rem',
  fontWeight: 900,
  background: theme.palette.mode === 'light'
    ? 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #ffffff 100%)'
    : 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 50%, #ffffff 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  marginBottom: theme.spacing(1),
  textShadow: theme.palette.mode === 'light'
    ? '0 0 40px rgba(255, 255, 255, 0.5)'
    : '0 0 40px rgba(165, 180, 252, 0.3)',
  letterSpacing: '-0.02em',
  animation: 'shimmer 3s ease-in-out infinite',
  '@keyframes shimmer': {
    '0%, 100%': { backgroundPosition: '0% 50%' },
    '50%': { backgroundPosition: '100% 50%' },
  },
  backgroundSize: '200% 200%',
}));

export const ToolCard = styled(Card)(({ theme }) => ({
  width: '100%',
  height: '100%',
  cursor: 'pointer',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  background: theme.palette.mode === 'light'
    ? 'rgba(255, 255, 255, 0.7)'
    : 'rgba(30, 30, 46, 0.7)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
  borderRadius: theme.spacing(3),
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: theme.palette.mode === 'light'
      ? '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5)'
      : '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
    background: theme.palette.mode === 'light'
      ? 'rgba(255, 255, 255, 0.9)'
      : 'rgba(40, 40, 60, 0.9)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
    transition: 'left 0.5s',
  },
  '&:hover::before': {
    left: '100%',
  },
}));

export const ToolCardOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  background: theme.palette.mode === 'light'
    ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))'
    : 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))',
  opacity: 0,
  transition: 'opacity 0.4s ease',
  borderRadius: theme.spacing(3),
  [`${ToolCard}:hover &`]: {
    opacity: 1,
  },
}));

export const IconContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  display: 'inline-flex',
  borderRadius: theme.spacing(2),
  background: theme.palette.mode === 'light'
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: theme.spacing(2),
  color: '#ffffff',
  boxShadow: theme.palette.mode === 'light'
    ? '0 4px 15px rgba(102, 126, 234, 0.4)'
    : '0 4px 15px rgba(102, 126, 234, 0.6)',
  transition: 'all 0.3s ease',
  [`${ToolCard}:hover &`]: {
    transform: 'rotate(5deg) scale(1.1)',
    boxShadow: theme.palette.mode === 'light'
      ? '0 8px 25px rgba(102, 126, 234, 0.6)'
      : '0 8px 25px rgba(102, 126, 234, 0.8)',
  },
}));

export const ContentPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  background: theme.palette.mode === 'light'
    ? 'rgba(255, 255, 255, 0.8)'
    : 'rgba(30, 30, 46, 0.8)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
  borderRadius: theme.spacing(4),
  boxShadow: theme.palette.mode === 'light'
    ? '0 20px 60px rgba(0, 0, 0, 0.1)'
    : '0 20px 60px rgba(0, 0, 0, 0.5)',
}));

export const ChatContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  height: '600px',
}));

export const MessagesContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  overflowY: 'auto',
  marginBottom: theme.spacing(2),
  padding: theme.spacing(2),
  backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[50] : theme.palette.grey[900],
  borderRadius: theme.shape.borderRadius * 2,
}));

export const MessageBubble = styled(Paper, {
  shouldForwardProp: (prop) => prop !== 'isUser',
})<{ isUser?: boolean }>(({ theme, isUser }) => ({
  maxWidth: '80%',
  padding: theme.spacing(1.5),
  backgroundColor: isUser
    ? theme.palette.primary.main
    : theme.palette.background.paper,
  color: isUser
    ? theme.palette.primary.contrastText
    : theme.palette.text.primary,
}));

export const ResultPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginTop: theme.spacing(2),
}));

export const CodeInput = styled(Box)(({ theme }) => ({
  '& .MuiInputBase-input': {
    fontFamily: 'monospace',
    fontSize: '0.875rem',
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[900] : theme.palette.grey[800],
    color: theme.palette.mode === 'light' ? theme.palette.grey[100] : theme.palette.grey[100],
  },
}));

export const OutputContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  height: '100%',
  minHeight: '300px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[50] : theme.palette.grey[800],
}));

export const MessageRow = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'alignRight',
})<{ alignRight?: boolean }>(({ theme, alignRight }) => ({
  display: 'flex',
  gap: theme.spacing(1.5),
  justifyContent: alignRight ? 'flex-end' : 'flex-start',
}));

export const MessageAvatar = styled(Box)(({ theme }) => ({
  flexShrink: 0,
  width: 32,
  height: 32,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const EmptyStateContainer = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
  color: theme.palette.text.secondary,
}));

export const InputRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
}));

export const ComponentHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(3),
}));

export const BackButtonContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  position: 'relative',
  zIndex: 1,
}));

export const SearchContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  position: 'relative',
  zIndex: 1,
}));

export const CategoryChip = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  padding: theme.spacing(0.75, 1.5),
  borderRadius: theme.spacing(3),
  background: theme.palette.mode === 'light'
    ? 'rgba(255, 255, 255, 0.6)'
    : 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  marginRight: theme.spacing(1),
  marginBottom: theme.spacing(1),
  '&:hover': {
    background: theme.palette.mode === 'light'
      ? 'rgba(255, 255, 255, 0.9)'
      : 'rgba(255, 255, 255, 0.2)',
    transform: 'translateY(-2px)',
  },
}));

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: theme.palette.mode === 'light'
    ? 'rgba(255, 255, 255, 0.8)'
    : 'rgba(20, 20, 30, 0.8)',
  backdropFilter: 'blur(20px)',
  borderBottom: `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'}`,
  boxShadow: 'none',
}));

