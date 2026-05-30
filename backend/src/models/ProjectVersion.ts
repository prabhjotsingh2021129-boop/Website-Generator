import { Schema, model } from 'mongoose';

const projectVersionSchema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    version: { type: Number, required: true },
    configSnapshot: { type: Schema.Types.Mixed, required: true },
    zipStorageKey: { type: String },
    zipUrl: { type: String },
    createdByUserId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

projectVersionSchema.index({ projectId: 1, version: -1 }, { unique: true });

export const ProjectVersionModel = model('ProjectVersion', projectVersionSchema);

