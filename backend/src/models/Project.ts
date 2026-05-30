import { Schema, model } from 'mongoose';

const projectSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String },
    businessName: { type: String, required: true },
    businessType: { type: String, required: true },
    configData: { type: Schema.Types.Mixed, required: true },
    currentVersion: { type: Number, default: 1 },
    status: { type: String, enum: ['draft', 'ready'], default: 'draft' },
    latestPreviewMeta: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

projectSchema.index({ userId: 1, updatedAt: -1 });
projectSchema.index({ userId: 1, businessType: 1 });

export const ProjectModel = model('Project', projectSchema);

