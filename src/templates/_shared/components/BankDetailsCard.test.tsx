import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { getSampleConfig } from '@/data/sampleData';
import { SiteConfigProvider } from '../context/SiteConfigContext';
import { BankDetailsCard } from './BankDetailsCard';

/**
 * Values that were previously hard-coded as fallbacks. They belong to one real
 * account, so no published site may ever show them unless its own owner typed them in.
 */
const LEAKED_DEFAULTS = ['78450200002946', 'BARB0VJMLUD', '9888244551', 'okbizaxis'];

function renderCard(templateMeta: Record<string, string> = {}, overrides = {}) {
  const config = {
    ...getSampleConfig('salon'),
    phone: '9876543210',
    businessName: 'Acme Salon',
    templateMeta,
    ...overrides,
  };
  return render(
    <SiteConfigProvider config={config}>
      <BankDetailsCard />
    </SiteConfigProvider>,
  );
}

afterEach(cleanup);

describe('BankDetailsCard', () => {
  it('renders nothing when the owner configured no payment details', () => {
    // Regression: this used to render a hard-coded account number, IFSC and UPI ID,
    // so any unconfigured site advertised somebody else's bank account.
    const view = renderCard();
    expect(view.container.innerHTML).toBe('');
  });

  it('never shows the old hard-coded account details', () => {
    const metas: Record<string, string>[] = [{}, { bankName: 'HDFC Bank' }, { upiId: 'acme@okaxis' }];
    for (const meta of metas) {
      const view = renderCard(meta);
      for (const leaked of LEAKED_DEFAULTS) {
        expect(view.container.textContent ?? '').not.toContain(leaked);
      }
      const html = view.container.innerHTML;
      for (const leaked of LEAKED_DEFAULTS) {
        expect(html).not.toContain(leaked);
      }
      cleanup();
    }
  });

  it('does not invent a UPI ID from the business phone number', () => {
    const view = renderCard({ accountNumber: '000111222333' });
    expect(view.container.textContent).not.toContain('9876543210@');
    expect(screen.queryByText('Scan to Pay with UPI')).toBeNull();
  });

  it('shows only the details that are configured', () => {
    renderCard({ bankName: 'HDFC Bank', accountNumber: '000111222333' });

    expect(screen.getByText('HDFC Bank')).toBeTruthy();
    expect(screen.getByText('000111222333')).toBeTruthy();
    // IFSC and account type were not provided, so their labels must not appear.
    expect(screen.queryByText('IFSC CODE')).toBeNull();
    expect(screen.queryByText('ACCOUNT TYPE')).toBeNull();
  });

  it('renders the UPI block with the configured ID and a matching pay link', () => {
    renderCard({ upiId: 'acme@okaxis' });

    expect(screen.getByText('acme@okaxis')).toBeTruthy();
    const payLink = screen.getByText('Pay via Any UPI App').closest('a');
    expect(payLink?.getAttribute('href')).toBe(
      'upi://pay?pa=acme%40okaxis&pn=Acme%20Salon&cu=INR',
    );
  });

  it('treats a blank configured value as absent', () => {
    const view = renderCard({ bankName: '   ', accountNumber: '', upiId: '  ' });
    expect(view.container.innerHTML).toBe('');
  });

  it('does not render a section for the account holder alone', () => {
    // Knowing the payee name without an account or UPI ID is not a payment method.
    const view = renderCard({ accountHolderLabel: 'ACCOUNT HOLDER' });
    expect(view.container.innerHTML).toBe('');
  });
});
