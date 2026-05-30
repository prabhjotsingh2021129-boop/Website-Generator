import type { AuthIdentity } from '../utils/authTypes.js';

declare global {
  namespace Express {
    interface Request {
      auth?: AuthIdentity;
    }
  }
}

export {};

