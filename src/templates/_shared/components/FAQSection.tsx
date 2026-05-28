import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { fadeInUp } from '../theme/animations';

const FAQS = [
  { q: 'What are your operating hours?', a: 'We are open from Monday to Saturday, 9:00 AM to 8:00 PM. We are closed on Sundays.' },
  { q: 'Do I need to book an appointment beforehand?', a: 'While walk-ins are welcome, we highly recommend booking an appointment to avoid long waiting times.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, mobile wallets, and cash.' },
  { q: 'Where are you located?', a: 'You can find our exact address and Google Maps location in the Contact section at the bottom of this page.' }
];

export function FAQSection() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
      <Container maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Frequently Asked Questions
        </Typography>
        <Box sx={{ boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)', borderRadius: 4, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
          {FAQS.map((faq, idx) => (
            <Accordion key={idx} elevation={0} disableGutters sx={{ borderBottom: idx < FAQS.length - 1 ? '1px solid' : 'none', borderColor: 'divider', '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />} sx={{ p: 3, bgcolor: 'background.paper' }}>
                <Typography variant="h6" fontWeight={600}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ p: 3, pt: 0, bgcolor: 'background.paper' }}>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
