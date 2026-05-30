import dayjs from 'dayjs';
import { connectDb, disconnectDb } from '../config/db.js';
import { env } from '../config/env.js';
import { UserModel } from '../models/User.js';
import { ProjectModel } from '../models/Project.js';
import { EntitlementModel } from '../models/Entitlement.js';

async function run() {
  await connectDb(env.MONGODB_URI);
  const user = await UserModel.findOneAndUpdate(
    { firebaseUid: 'demo-firebase-user' },
    {
      firebaseUid: 'demo-firebase-user',
      email: 'demo@example.com',
      phone: '+919999999999',
      name: 'Demo User',
      lastLoginAt: new Date(),
    },
    { upsert: true, new: true },
  );

  const project = await ProjectModel.create({
    userId: user._id,
    title: 'Demo Chemist Website',
    businessName: 'Demo Chemist',
    businessType: 'chemist',
    configData: { businessName: 'Demo Chemist', businessType: 'chemist' },
    currentVersion: 1,
    status: 'ready',
  });

  await EntitlementModel.create({
    userId: user._id,
    projectId: project._id,
    orderId: project._id,
    type: 'source_download_access',
    validFrom: new Date(),
    validUntil: dayjs().add(90, 'day').toDate(),
    status: 'active',
    downloadLimit: null,
  });

  console.log('Seed complete');
  await disconnectDb();
}

run().catch(async (error) => {
  console.error(error);
  await disconnectDb();
  process.exit(1);
});

