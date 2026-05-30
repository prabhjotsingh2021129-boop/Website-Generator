import { Schema, model } from 'mongoose';

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    status: {
      type: String,
      enum: ['created', 'paid', 'failed', 'refunded'],
      default: 'created',
      index: true,
    },
    razorpayOrderId: { type: String, required: true, unique: true, index: true },
    purpose: { type: String, default: 'project_download_90d' },
    notes: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

export const OrderModel = model('Order', orderSchema);

