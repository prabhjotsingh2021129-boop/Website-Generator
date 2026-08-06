import { useState } from 'react';
import { Box, Container, Typography, Collapse, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const FAQS = [
  {
    question: 'Do I need to know how to code?',
    answer: 'Not at all! SiteGen Pro is designed for absolute beginners and marketing agencies alike. Just fill out a simple form, choose your template, and our engine generates a live, publication-ready website instantly.'
  },
  {
    question: 'How does live publishing work?',
    answer: 'Once you customize your business profile, select your plan duration (1 Year, 2 Years, or 5 Years) and complete checkout via Razorpay. Your project immediately goes live on a custom link (e.g., sitegenpro.com/site/your-business-slug).'
  },
  {
    question: 'Is the generated website mobile-friendly?',
    answer: 'Absolutely. Every single template is built with a mobile-first approach using Material UI. Your website will look stunning and function perfectly on smartphones, tablets, and desktop computers.'
  },
  {
    question: 'What plan durations are available and how does billing work?',
    answer: 'You can choose between 1 Year, 2 Years, or 5 Years of live access for your digital business card, mini site, or full website. Payments are one-time per project via Razorpay with zero recurring monthly subscription traps.'
  },
  {
    question: 'Can I edit my business site after publishing?',
    answer: 'Yes! You can update your business info, phone number, services list, gallery images, or UPI payment QR anytime from your My Projects dashboard. Re-publishing updates your live site instantly.'
  }
];

function FaqItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <Box 
      onClick={onClick}
      sx={{ 
        py: { xs: 2.25, sm: 3 }, 
        px: { xs: 1, sm: 2 },
        borderBottom: '1px solid',
        borderColor: isOpen ? 'primary.main' : 'divider',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: isOpen ? 'primary.main' : 'text.disabled',
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5 }}>
        <Typography variant="subtitle1" fontWeight={600} sx={{ color: isOpen ? 'primary.main' : 'text.primary', fontSize: { xs: '0.95rem', sm: '1.05rem' }, lineHeight: 1.35, transition: 'color 0.3s ease' }}>
          {question}
        </Typography>
        <IconButton 
          size="small"
          sx={{ 
            bgcolor: isOpen ? 'rgba(79, 70, 229, 0.1)' : 'transparent', 
            color: isOpen ? 'primary.main' : 'text.secondary',
            transition: 'all 0.3s ease',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            flexShrink: 0,
            '&:hover': { bgcolor: isOpen ? 'rgba(79, 70, 229, 0.2)' : 'rgba(0,0,0,0.04)' }
          }}
        >
          {isOpen ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
        </IconButton>
      </Box>
      <Collapse in={isOpen}>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.6, fontSize: { xs: '0.85rem', sm: '0.875rem' }, pr: { md: 6 } }}>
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
      py: { xs: 5, md: 10 },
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
        <Box textAlign="center" mb={{ xs: 4, md: 8 }}>
          <Typography 
            variant="h3" 
            fontWeight={800} 
            gutterBottom 
            sx={{ 
              letterSpacing: '-0.02em', 
              color: 'text.primary',
              fontSize: { xs: '1.65rem', sm: '2.4rem', md: '3.2rem' },
              lineHeight: 1.25,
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
          <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 400, mt: 1, fontSize: { xs: '0.95rem', sm: '1.1rem' } }}>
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
