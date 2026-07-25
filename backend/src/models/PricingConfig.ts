import { Schema, model } from 'mongoose';

const pricingConfigSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'default' },
    matrixInr: { type: Schema.Types.Mixed, required: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

export const PricingConfigModel = model('PricingConfig', pricingConfigSchema);
