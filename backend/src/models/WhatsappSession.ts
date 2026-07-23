import { Schema, model } from 'mongoose';

export type WhatsappConversationStep =
  | 'business_type'
  | 'project_type'
  | 'template_choice'
  | 'business_name'
  | 'owner_name'
  | 'phone'
  | 'city'
  | 'address'
  | 'done';

const whatsappSessionSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true, index: true },
    step: {
      type: String,
      enum: ['business_type', 'project_type', 'template_choice', 'business_name', 'owner_name', 'phone', 'city', 'address', 'done'],
      default: 'project_type',
    },
    answers: { type: Schema.Types.Mixed, default: {} },
    configData: { type: Schema.Types.Mixed },
    previewToken: { type: String, index: true, sparse: true },
    hasWelcomed: { type: Boolean, default: false },
    processedMessageIds: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const WhatsappSessionModel = model('WhatsappSession', whatsappSessionSchema);
