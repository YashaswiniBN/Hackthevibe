import mongoose from 'mongoose';

export interface IAlert {
  _id?: string;
  projectId: string;
  type: 'risk_spike' | 'velocity_drop' | 'team_issue' | 'deadline_risk' | 'code_quality';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  sourceEvents: string[]; // References to SourceEvent IDs
  status: 'active' | 'acknowledged' | 'resolved';
  acknowledgedBy?: string;
  acknowledgedAt?: Date;
  resolvedAt?: Date;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const alertSchema = new mongoose.Schema<IAlert>({
  projectId: { type: String, required: true },
  type: { 
    type: String, 
    required: true,
    enum: ['risk_spike', 'velocity_drop', 'team_issue', 'deadline_risk', 'code_quality']
  },
  severity: { 
    type: String, 
    required: true,
    enum: ['low', 'medium', 'high', 'critical']
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  sourceEvents: [{ type: String }],
  status: { 
    type: String, 
    enum: ['active', 'acknowledged', 'resolved'],
    default: 'active'
  },
  acknowledgedBy: { type: String },
  acknowledgedAt: { type: Date },
  resolvedAt: { type: Date },
  metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
}, {
  timestamps: true
});

// Indexes for performance
alertSchema.index({ projectId: 1, status: 1 });
alertSchema.index({ severity: -1, createdAt: -1 });
alertSchema.index({ type: 1, status: 1 });

export const Alert = mongoose.model<IAlert>('Alert', alertSchema);