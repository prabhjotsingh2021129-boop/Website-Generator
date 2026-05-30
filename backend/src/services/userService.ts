import { UserModel } from '../models/User.js';
import type { AuthIdentity } from '../utils/authTypes.js';

export async function upsertUserFromAuth(identity: AuthIdentity) {
  return UserModel.findOneAndUpdate(
    { firebaseUid: identity.uid },
    {
      firebaseUid: identity.uid,
      phone: identity.phone ?? undefined,
      email: identity.email ?? undefined,
      name: identity.name ?? undefined,
      lastLoginAt: new Date(),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
}

export async function findUserByFirebaseUid(firebaseUid: string) {
  return UserModel.findOne({ firebaseUid });
}

