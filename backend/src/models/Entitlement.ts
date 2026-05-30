import { Schema, model } from 'mongoose';

const entitlementSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    type: { type: String, default: 'source_download_access' },
    validFrom: { type: Date, required: true },
    validUntil: { type: Date, required: true, index: true },
    status: {
      type: String,
      enum: ['active', 'expired', 'revoked'],
      default: 'active',
      index: true,
    },
    downloadLimit: { type: Number, default: null },
  },
  { timestamps: true },
);

// Lookup latest entitlement for a user's project
entitlementSchema.index({ userId: 1, projectId: 1, status: 1, validUntil: -1 });
// Expiry sweeps / active entitlement queries
entitlementSchema.index({ validUntil: 1, status: 1 });
entitlementSchema.index({ projectId: 1, status: 1 });
entitlementSchema.index({ userId: 1, status: 1, validUntil: -1 });

export const EntitlementModel = model('Entitlement', entitlementSchema);

