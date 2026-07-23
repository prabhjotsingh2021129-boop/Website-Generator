import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { ProjectModel } from '../models/Project.js';

async function run() {
  await mongoose.connect(env.MONGODB_URI);
  const [total, typeCounts, missingSlug, missingTemplate, missingData] = await Promise.all([
    ProjectModel.countDocuments({}),
    ProjectModel.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]),
    ProjectModel.countDocuments({ $or: [{ slug: { $exists: false } }, { slug: '' }] }),
    ProjectModel.countDocuments({ $or: [{ template: { $exists: false } }, { template: '' }] }),
    ProjectModel.countDocuments({ data: { $exists: false } }),
  ]);

  console.log(
    JSON.stringify(
      {
        total,
        byType: typeCounts,
        missingSlug,
        missingTemplate,
        missingData,
      },
      null,
      2,
    ),
  );
  await mongoose.disconnect();
}

void run();
