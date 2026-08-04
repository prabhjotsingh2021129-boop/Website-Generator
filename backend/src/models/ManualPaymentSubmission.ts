import { Schema, model } from 'mongoose';

const manualPaymentSubmissionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    durationYears: { type: Number, enum: [1, 2, 5], required: true },
    amountInr: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    utr: { type: String, uppercase: true, trim: true },
    screenshotUrl: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    adminReview: {
      reviewedByUserId: { type: Schema.Types.ObjectId, ref: 'User' },
      reviewedAt: { type: Date },
      note: { type: String },
      rejectionReason: { type: String },
    },
    approvalSnapshot: {
      approvedAmountInr: { type: Number },
      approvedDurationYears: { type: Number, enum: [1, 2, 5] },
      orderId: { type: Schema.Types.ObjectId, ref: 'Order' },
      paymentId: { type: Schema.Types.ObjectId, ref: 'Payment' },
      entitlementId: { type: Schema.Types.ObjectId, ref: 'Entitlement' },
      liveUrl: { type: String },
    },
  },
  { timestamps: true },
);

manualPaymentSubmissionSchema.index({ status: 1, createdAt: -1 });
manualPaymentSubmissionSchema.index({ projectId: 1, status: 1, createdAt: -1 });
manualPaymentSubmissionSchema.index({ userId: 1, createdAt: -1 });
manualPaymentSubmissionSchema.index(
  { utr: 1 },
  {
    unique: true,
    sparse: true,
  },
);

export const ManualPaymentSubmissionModel = model(
  'ManualPaymentSubmission',
  manualPaymentSubmissionSchema,
);
