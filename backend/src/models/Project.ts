import { Schema, model } from 'mongoose';

const projectSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String },
    type: {
      type: String,
      enum: ['business-card', 'mini-site', 'website'],
      default: 'website',
      index: true,
    },
    slug: { type: String },
    template: { type: String },
    projectName: { type: String, required: true },
    published: { type: Boolean, default: false, index: true },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
      index: true,
    },
    entitlement: { type: Schema.Types.Mixed },
    data: { type: Schema.Types.Mixed, required: true },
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
projectSchema.index({ userId: 1, type: 1, updatedAt: -1 });
projectSchema.index({ slug: 1 }, { unique: true, sparse: true });

export const ProjectModel = model('Project', projectSchema);

