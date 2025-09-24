import mongoose from 'mongoose';

export interface ISourceEvent {
  _id?: string;
  projectId: string;
  sourceType: 'jira' | 'slack' | 'github';
  eventType: string;
  sourceId: string;
  payload: Record<string, any>;
  processedAt?: Date;
  createdAt: Date;
}

const sourceEventSchema = new mongoose.Schema<ISourceEvent>({
  projectId: { type: String, required: true },
  sourceType: { 
    type: String, 
    required: true, 
    enum: ['jira', 'slack', 'github'] 
  },
  eventType: { type: String, required: true },
  sourceId: { type: String, required: true },
  payload: { type: mongoose.Schema.Types.Mixed, required: true },
  processedAt: { type: Date }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Indexes for performance
sourceEventSchema.index({ projectId: 1, createdAt: -1 });
sourceEventSchema.index({ sourceType: 1, eventType: 1 });
sourceEventSchema.index({ sourceId: 1 });
sourceEventSchema.index({ processedAt: 1 });

export const SourceEvent = mongoose.model<ISourceEvent>('SourceEvent', sourceEventSchema);