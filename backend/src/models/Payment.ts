import { Schema, model } from 'mongoose';

const paymentSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    razorpayPaymentId: { type: String, unique: true, sparse: true },
    razorpaySignature: { type: String },
    method: { type: String },
    verified: { type: Boolean, default: false, index: true },
    paidAt: { type: Date },
    rawWebhookEvent: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

paymentSchema.index({ userId: 1, projectId: 1 });
paymentSchema.index({ orderId: 1, verified: 1 });

export const PaymentModel = model('Payment', paymentSchema);

