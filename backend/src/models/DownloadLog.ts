import { Schema, model } from 'mongoose';

const downloadLogSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    projectVersionId: { type: Schema.Types.ObjectId, ref: 'ProjectVersion', required: true },
    downloadedAt: { type: Date, default: Date.now, index: true },
    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true },
);

export const DownloadLogModel = model('DownloadLog', downloadLogSchema);

