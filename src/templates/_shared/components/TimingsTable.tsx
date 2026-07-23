import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import type { TimingEntry } from '../types/siteConfig';

export function TimingsTable({ timings, title = 'Opening Hours' }: { timings: TimingEntry[]; title?: string }) {
  return (
    <>
      <Typography variant="h6" gutterBottom fontWeight={700} sx={{ fontSize: '1.05rem' }}>
        {title}
      </Typography>
      <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3, borderColor: 'rgba(11,23,41,0.1)', overflow: 'hidden' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Day</TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Hours</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {timings.map((row) => (
              <TableRow key={row.day} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
                <TableCell sx={{ fontSize: '0.9rem', fontWeight: 600 }}>{row.day}</TableCell>
                <TableCell sx={{ fontSize: '0.9rem', color: row.closed ? 'text.secondary' : 'text.primary', fontWeight: row.closed ? 500 : 600 }}>
                  {row.closed ? 'Closed' : `${row.open} – ${row.close}`}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
