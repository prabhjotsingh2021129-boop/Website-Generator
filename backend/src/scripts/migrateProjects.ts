import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { ProjectModel } from '../models/Project.js';
import { toSlug } from '../services/projectService.js';

async function run() {
  await mongoose.connect(env.MONGODB_URI);
  const cursor = ProjectModel.find({}).cursor();
  let scanned = 0;
  let updated = 0;

  for await (const project of cursor) {
    scanned += 1;
    const projectName = project.projectName ?? project.businessName ?? project.title;
    const template = project.template ?? project.businessType;
    const data = project.data ?? project.configData;
    if (!projectName || !template || !data) continue;

    const patch: Record<string, unknown> = {};
    if (!project.type) patch.type = 'website';
    if (!project.projectName) patch.projectName = projectName;
    if (!project.template) patch.template = template;
    if (!project.data) patch.data = data;
    if (!project.slug) patch.slug = toSlug(projectName);
    if (!project.businessName) patch.businessName = projectName;
    if (!project.businessType) patch.businessType = template;
    if (!project.configData) patch.configData = data;
    if (!project.paymentStatus) patch.paymentStatus = 'pending';

    if (Object.keys(patch).length > 0) {
      updated += 1;
      await ProjectModel.updateOne({ _id: project._id }, { $set: patch });
    }
  }

  console.log(JSON.stringify({ scanned, updated }, null, 2));
  await mongoose.disconnect();
}

void run();
