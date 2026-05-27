import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
} from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

interface TestPackage {
  name: string;
  price: string;
  fastingRequired?: boolean;
}

export function TestPackagesTable() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { testPackages?: TestPackage[] };
  const packages = meta?.testPackages?.length
    ? meta.testPackages
    : config.services.map((s) => ({
        name: s.title,
        price: s.price ?? '—',
        fastingRequired: false,
      }));

  return (
    <Box id="packages" component="section" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Test Packages
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Package</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Fasting</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {packages.map((p) => (
                <TableRow key={p.name}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.price}</TableCell>
                  <TableCell>
                    {p.fastingRequired ? (
                      <Chip label="Required" size="small" color="warning" />
                    ) : (
                      <Chip label="Not required" size="small" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
}
