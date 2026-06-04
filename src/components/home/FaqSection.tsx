import { useState } from 'react';
import { Box, Container, Typography, Collapse, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const FAQS = [
  {
    question: 'Do I need to know how to code?',
    answer: 'Not at all! SiteGen Pro is designed for absolute beginners and marketing agencies alike. Just fill out a simple form, and our engine generates a complete, production-ready React website for you instantly.'
  },
  {
    question: 'Can I connect my own domain?',
    answer: 'Yes! When you download the source code, you get a fully functional React application. You can deploy it to platforms like Vercel, Netlify, or your own hosting in one click and attach any custom domain.'
  },
  {
    question: 'Is the generated website mobile-friendly?',
    answer: 'Absolutely. Every single template is built with a mobile-first approach using Material UI. Your website will look stunning and function perfectly on smartphones, tablets, and desktop computers.'
  },
  {
    question: 'What do I get when I download the source code?',
    answer: 'You receive a complete, uncompiled React (Vite) project. It includes all the components, routing, theme configurations, and optimized assets. You have 100% ownership and can edit the code however you like.'
  },
  {
    question: 'Can I change the colors and branding?',
    answer: 'Yes! During the builder step, you can select your custom primary and secondary brand colors. The entire website template will intelligently adapt to your color scheme, including buttons, backgrounds, and text highlights.'
  }
];

function FaqItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <Box 
      onClick={onClick}
      sx={{ 
        py: 3, 
        px: 2,
        borderBottom: '1px solid',
        borderColor: isOpen ? 'primary.main' : 'divider',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: isOpen ? 'primary.main' : 'text.disabled',
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="subtitle1" fontWeight={600} sx={{ color: isOpen ? 'primary.main' : 'text.primary', fontSize: '1.05rem', transition: 'color 0.3s ease' }}>
          {question}
        </Typography>
        <IconButton 
          size="small"
          sx={{ 
            bgcolor: isOpen ? 'rgba(79, 70, 229, 0.1)' : 'transparent', 
            color: isOpen ? 'primary.main' : 'text.secondary',
            transition: 'all 0.3s ease',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            '&:hover': { bgcolor: isOpen ? 'rgba(79, 70, 229, 0.2)' : 'rgba(0,0,0,0.04)' }
          }}
        >
          {isOpen ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
        </IconButton>
      </Box>
      <Collapse in={isOpen}>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, lineHeight: 1.6, pr: { md: 6 } }}>
          {answer}
        </Typography>
      </Collapse>
    </Box>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Box
      id="faq"
      component="section"
      sx={{
      py: { xs: 8, md: 10 },
      scrollMarginTop: 88,
      bgcolor: 'background.paper',
      position: 'relative',
      overflow: 'hidden',
      backgroundImage: 'radial-gradient(var(--mui-palette-divider) 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }}>
      {/* Background glow decoration */}
      <Box sx={{ position: 'absolute', top: '20%', left: '-10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(236, 72, 153, 0.05) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <Box sx={{ position: 'absolute', bottom: '-10%', right: '-10%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box textAlign="center" mb={8}>
          <Typography 
            variant="h3" 
            fontWeight={800} 
            gutterBottom 
            sx={{ 
              letterSpacing: '-0.02em', 
              color: 'text.primary'
            }}
          >
            Frequently asked{' '}
            <Box component="span" sx={{ 
              background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              questions
            </Box>
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 400, mt: 1 }}>
            Everything you need to know about the product and billing.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {FAQS.map((faq, idx) => (
            <FaqItem 
              key={idx} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === idx} 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)} 
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
