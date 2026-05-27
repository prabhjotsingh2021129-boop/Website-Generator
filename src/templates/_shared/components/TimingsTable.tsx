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
      <Typography variant="h5" gutterBottom fontWeight={600}>
        {title}
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Day</TableCell>
              <TableCell>Hours</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {timings.map((row) => (
              <TableRow key={row.day}>
                <TableCell>{row.day}</TableCell>
                <TableCell>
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
