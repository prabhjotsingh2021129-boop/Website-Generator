declare module 'resend' {
  export class Resend {
    constructor(apiKey: string);
    emails: {
      send: (options: {
        from: string;
        to: string;
        subject: string;
        html: string;
        replyTo?: string;
      }) => Promise<{ data?: { id: string }; error?: { message: string } | null }>;
    };
  }
}
