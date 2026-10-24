export interface AuthIdentity {
  uid: string;
  phone?: string | null;
  email?: string | null;
  /** Firebase `email_verified`. Admin matching by email requires it. */
  emailVerified?: boolean;
  name?: string | null;
}

