import { useState } from 'react';
import { Box, Container, Typography, Collapse, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const FAQS = [
  { question: 'What are your operating hours?', answer: 'We are open Monday through Saturday from 9:00 AM to 8:00 PM. We are closed on Sundays.' },
  { question: 'Do I need to book an appointment beforehand?', answer: 'While we welcome walk-ins, we highly recommend booking an appointment to ensure you receive prompt service without waiting.' },
  { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, UPI, Google Pay, and cash. Financing options are available for selected services.' },
  { question: 'Is there parking available?', answer: 'Yes, we have dedicated parking spots right in front of our premises for your convenience.' },
  { question: 'Do you offer home services?', answer: 'Yes, depending on the service and location. Please contact us directly to discuss home visit availability.' }
];

export function FAQSection() {
  const [expanded, setExpanded] = useState<number | false>(0);

  return (
    <Box component="section" sx={{ py: { xs: 12, md: 16 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="md">
        <Typography variant="h2" fontWeight={800} textAlign="center" gutterBottom sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, mb: 8 }}>
          Common <Box component="span" sx={{ color: 'primary.main' }}>Questions</Box>
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {FAQS.map((faq, index) => {
            const isExpanded = expanded === index;
            return (
              <Box 
                key={index} 
                onClick={() => setExpanded(isExpanded ? false : index)}
                sx={{ 
                  bgcolor: isExpanded ? '#0B1729' : 'transparent',
                  color: isExpanded ? '#fff' : '#0B1729',
                  border: '2px solid',
                  borderColor: isExpanded ? '#0B1729' : 'rgba(11,23,41,0.1)',
                  borderRadius: 4,
                  p: { xs: 3, md: 4 },
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    borderColor: '#0B1729',
                    transform: isExpanded ? 'none' : 'translateX(8px)'
                  }
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, pr: 2, fontSize: { xs: '1.1rem', md: '1.4rem' } }}>
                    {faq.question}
                  </Typography>
                  <IconButton 
                    disableRipple 
                    sx={{ 
                      color: isExpanded ? '#fff' : '#0B1729', 
                      bgcolor: isExpanded ? 'rgba(255,255,255,0.1)' : 'rgba(11,23,41,0.05)',
                      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.4s ease'
                    }}
                  >
                    {isExpanded ? <RemoveIcon /> : <AddIcon />}
                  </IconButton>
                </Box>
                <Collapse in={isExpanded}>
                  <Typography variant="body1" sx={{ mt: 3, opacity: 0.8, fontSize: '1.1rem', lineHeight: 1.6 }}>
                    {faq.answer}
                  </Typography>
                </Collapse>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
