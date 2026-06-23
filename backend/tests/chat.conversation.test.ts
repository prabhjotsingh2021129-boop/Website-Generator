import { describe, expect, it } from 'vitest';
import { processConversationMessage } from '../src/services/chat/conversationEngine.js';

describe('conversation engine', () => {
  it('prompts for business type on first message', () => {
    const result = processConversationMessage(
      { step: 'business_type', hasWelcomed: false, answers: {} },
      'hello',
      false,
    );
    expect(result.welcomeOnly).toBe(true);
    expect(result.reply).toContain('Choose your business type');
  });

  it('advances through business name after type selection', () => {
    const result = processConversationMessage(
      { step: 'business_type', hasWelcomed: true, answers: {} },
      '4',
      false,
    );
    expect(result.nextStep).toBe('business_name');
    expect(result.answers.businessType).toBe('chemist');
  });

  it('completes flow and returns preview token', () => {
    const result = processConversationMessage(
      {
        step: 'address',
        hasWelcomed: true,
        answers: {
          businessType: 'chemist',
          businessName: 'Test Pharmacy',
          ownerName: 'Amit',
          phone: '+91 99999 88888',
          city: 'Delhi',
        },
      },
      '12 MG Road, Delhi',
      false,
    );
    expect(result.completed).toBe(true);
    expect(result.previewToken).toBeTruthy();
    expect(result.reply).toContain('/preview/chemist?t=');
  });
});
