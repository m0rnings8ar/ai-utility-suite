'use client';

import { useState, useMemo } from 'react';
import {
  MessageSquare,
  FileText,
  Languages,
  Brain,
  Search,
  Calendar,
  Sparkles,
  Code,
  Heart,
  HelpCircle
} from 'lucide-react';
import {
  Container,
  Typography,
  Button,
  CardContent,
  Toolbar,
  TextField,
  InputAdornment,
  Fade,
  Box,
  Grid,
} from '@mui/material';
import { ArrowBack, Search as SearchIcon } from '@mui/icons-material';
import Chatbot from './components/Chatbot';
import Summarizer from './components/Summarizer';
import Translator from './components/Translator';
import ReasoningPrompt from './components/ReasoningPrompt';
import ExtractionPrompt from './components/ExtractionPrompt';
import PlanningPrompt from './components/PlanningPrompt';
import TextGenerator from './components/TextGenerator';
import CodeExplainer from './components/CodeExplainer';
import SentimentAnalyzer from './components/SentimentAnalyzer';
import QuestionAnswering from './components/QuestionAnswering';
import ThemeToggle from './components/ThemeToggle';
import AIProviderToggle from './components/AIProviderToggle';
import {
  MainContainer,
  HeaderContainer,
  TitleTypography,
  ToolCard,
  ToolCardOverlay,
  IconContainer,
  ContentPaper,
  BackButtonContainer,
  SearchContainer,
  CategoryChip,
  StyledAppBar,
} from './components/styled';

type Tool = {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  component: React.ComponentType;
  category: string;
  color?: string;
};

const tools: Tool[] = [
  {
    id: 'chatbot',
    name: 'Chatbot',
    description: 'Have a conversation with AI',
    icon: <MessageSquare className="w-6 h-6" />,
    component: Chatbot,
    category: 'Communication',
  },
  {
    id: 'summarizer',
    name: 'Summarizer',
    description: 'Summarize long texts',
    icon: <FileText className="w-6 h-6" />,
    component: Summarizer,
    category: 'Text Processing',
  },
  {
    id: 'translator',
    name: 'Translator',
    description: 'Translate text between languages',
    icon: <Languages className="w-6 h-6" />,
    component: Translator,
    category: 'Text Processing',
  },
  {
    id: 'reasoning',
    name: 'Reasoning Prompt',
    description: 'Get step-by-step reasoning',
    icon: <Brain className="w-6 h-6" />,
    component: ReasoningPrompt,
    category: 'Analysis',
  },
  {
    id: 'extraction',
    name: 'Extraction Prompt',
    description: 'Extract structured data from text',
    icon: <Search className="w-6 h-6" />,
    component: ExtractionPrompt,
    category: 'Analysis',
  },
  {
    id: 'planning',
    name: 'Planning Prompt',
    description: 'Create detailed plans and strategies',
    icon: <Calendar className="w-6 h-6" />,
    component: PlanningPrompt,
    category: 'Productivity',
  },
  {
    id: 'text-generator',
    name: 'Text Generator',
    description: 'Generate creative text content',
    icon: <Sparkles className="w-6 h-6" />,
    component: TextGenerator,
    category: 'Creative',
  },
  {
    id: 'code-explainer',
    name: 'Code Explainer',
    description: 'Explain code in simple terms',
    icon: <Code className="w-6 h-6" />,
    component: CodeExplainer,
    category: 'Development',
  },
  {
    id: 'sentiment',
    name: 'Sentiment Analyzer',
    description: 'Analyze sentiment of text',
    icon: <Heart className="w-6 h-6" />,
    component: SentimentAnalyzer,
    category: 'Analysis',
  },
  {
    id: 'qa',
    name: 'Question Answering',
    description: 'Answer questions from context',
    icon: <HelpCircle className="w-6 h-6" />,
    component: QuestionAnswering,
    category: 'Communication',
  },
];

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const cats = ['All', ...Array.from(new Set(tools.map(t => t.category)))];
    return cats;
  }, []);

  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const SelectedComponent = selectedTool
    ? tools.find(t => t.id === selectedTool)?.component
    : null;

  return (
    <>
      <StyledAppBar position="sticky" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              AI Suite
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AIProviderToggle />
            <ThemeToggle />
          </Box>
        </Toolbar>
      </StyledAppBar>
      <MainContainer>
        <Container maxWidth="xl">
          <HeaderContainer>
            <Fade in timeout={800}>
              <Box>
                <TitleTypography variant="h2" component="h1">
                  AI Utility Suite
                </TitleTypography>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontWeight: 300,
                    letterSpacing: '0.05em',
                    mt: 1,
                  }}
                >
                  Powerful AI tools at your fingertips
                </Typography>
              </Box>
            </Fade>
          </HeaderContainer>

          {!selectedTool ? (
            <>
              <SearchContainer>
                <Fade in timeout={1000}>
                  <Box>
                    <TextField
                      fullWidth
                      placeholder="Search tools..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          background: (theme) => theme.palette.mode === 'light'
                            ? 'rgba(255, 255, 255, 0.9)'
                            : 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(20px)',
                          borderRadius: 3,
                          color: (theme) => theme.palette.mode === 'light'
                            ? theme.palette.text.primary
                            : 'rgba(255, 255, 255, 0.9)',
                          '&:hover': {
                            background: (theme) => theme.palette.mode === 'light'
                              ? 'rgba(255, 255, 255, 0.95)'
                              : 'rgba(255, 255, 255, 0.15)',
                          },
                          '&.Mui-focused': {
                            background: (theme) => theme.palette.mode === 'light'
                              ? 'rgba(255, 255, 255, 1)'
                              : 'rgba(255, 255, 255, 0.2)',
                          },
                          '& .MuiOutlinedInput-input': {
                            color: (theme) => theme.palette.mode === 'light'
                              ? theme.palette.text.primary
                              : 'rgba(255, 255, 255, 0.9)',
                            '&::placeholder': {
                              color: (theme) => theme.palette.mode === 'light'
                                ? 'rgba(0, 0, 0, 0.6)'
                                : 'rgba(255, 255, 255, 0.6)',
                              opacity: 1,
                            },
                          },
                        },
                        '& .MuiInputAdornment-root .MuiSvgIcon-root': {
                          color: (theme) => theme.palette.mode === 'light'
                            ? theme.palette.text.secondary
                            : 'rgba(255, 255, 255, 0.7)',
                        },
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Fade>
                <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {categories.map((category) => (
                    <CategoryChip
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      sx={{
                        background:
                          selectedCategory === category
                            ? 'rgba(102, 126, 234, 0.3)'
                            : undefined,
                        border:
                          selectedCategory === category
                            ? '1px solid rgba(102, 126, 234, 0.5)'
                            : undefined,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: selectedCategory === category ? 600 : 400,
                          color: 'rgba(255, 255, 255, 0.9)',
                        }}
                      >
                        {category}
                      </Typography>
                    </CategoryChip>
                  ))}
                </Box>
              </SearchContainer>

              <Fade in timeout={1200}>
                <Grid container spacing={2}>
                  {filteredTools.length > 0 ? (
                    filteredTools.map((tool, index) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={tool.id}>
                        <Fade in timeout={800} style={{ transitionDelay: `${index * 50}ms` }}>
                          <Box>
                            <ToolCard onClick={() => setSelectedTool(tool.id)}>
                              <ToolCardOverlay />
                              <CardContent sx={{ position: 'relative', p: 3 }}>
                                <IconContainer>
                                  {tool.icon}
                                </IconContainer>
                                <Typography
                                  variant="h6"
                                  component="h3"
                                  gutterBottom
                                  sx={{ fontWeight: 600, mb: 1 }}
                                >
                                  {tool.name}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: 'text.secondary',
                                    lineHeight: 1.6,
                                  }}
                                >
                                  {tool.description}
                                </Typography>
                                <Box
                                  sx={{
                                    mt: 2,
                                    pt: 1.5,
                                    borderTop: '1px solid',
                                    borderColor: 'divider',
                                  }}
                                >
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      color: 'primary.main',
                                      fontWeight: 500,
                                      textTransform: 'uppercase',
                                      letterSpacing: '0.05em',
                                      fontSize: '0.7rem',
                                    }}
                                  >
                                    {tool.category}
                                  </Typography>
                                </Box>
                              </CardContent>
                            </ToolCard>
                          </Box>
                        </Fade>
                      </Grid>
                    ))
                  ) : (
                    <Grid size={12}>
                      <Box
                        sx={{
                          textAlign: 'center',
                          py: 8,
                          color: 'rgba(255, 255, 255, 0.7)',
                        }}
                      >
                        <Typography variant="h6" gutterBottom>
                          No tools found
                        </Typography>
                        <Typography variant="body2">
                          Try adjusting your search or category filter
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </Fade>
            </>
          ) : (
            <Container maxWidth="md">
              <Fade in timeout={600}>
                <Box>
                  <BackButtonContainer>
                    <Button
                      variant="outlined"
                      startIcon={<ArrowBack />}
                      onClick={() => setSelectedTool(null)}
                      sx={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 1)',
                        },
                      }}
                    >
                      Back to Tools
                    </Button>
                  </BackButtonContainer>
                  <ContentPaper elevation={3}>
                    {SelectedComponent && <SelectedComponent />}
                  </ContentPaper>
                </Box>
              </Fade>
            </Container>
          )}
        </Container>
      </MainContainer>
    </>
  );
}
