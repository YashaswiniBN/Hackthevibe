import mongoose from 'mongoose';

export interface IInsightSnapshot {
  _id?: string;
  projectId: string;
  timestamp: Date;
  metrics: {
    velocity: {
      commitVelocity: number;
      ticketVelocity: number;
      prMergeTime: number;
    };
    teamHealth: {
      sentiment: 'positive' | 'neutral' | 'negative';
      workload: 'low' | 'normal' | 'high';
      collaboration: 'poor' | 'good' | 'excellent';
    };
    codeQuality: {
      testCoverage?: number;
      prReviewTime: number;
      bugRate: number;
    };
  };
  riskFactors: {
    factor: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }[];
  overallRiskScore: number;
  createdAt: Date;
}

const insightSnapshotSchema = new mongoose.Schema<IInsightSnapshot>({
  projectId: { type: String, required: true },
  timestamp: { type: Date, required: true },
  metrics: {
    velocity: {
      commitVelocity: { type: Number, default: 0 },
      ticketVelocity: { type: Number, default: 0 },
      prMergeTime: { type: Number, default: 0 }
    },
    teamHealth: {
      sentiment: { 
        type: String, 
        enum: ['positive', 'neutral', 'negative'], 
        default: 'neutral' 
      },
      workload: { 
        type: String, 
        enum: ['low', 'normal', 'high'], 
        default: 'normal' 
      },
      collaboration: { 
        type: String, 
        enum: ['poor', 'good', 'excellent'], 
        default: 'good' 
      }
    },
    codeQuality: {
      testCoverage: { type: Number, min: 0, max: 100 },
      prReviewTime: { type: Number, default: 0 },
      bugRate: { type: Number, default: 0 }
    }
  },
  riskFactors: [{
    factor: { type: String, required: true },
    severity: { 
      type: String, 
      enum: ['low', 'medium', 'high'], 
      required: true 
    },
    description: { type: String, required: true }
  }],
  overallRiskScore: { type: Number, required: true, min: 0, max: 100 }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Indexes for performance
insightSnapshotSchema.index({ projectId: 1, timestamp: -1 });
insightSnapshotSchema.index({ overallRiskScore: -1 });

export const InsightSnapshot = mongoose.model<IInsightSnapshot>('InsightSnapshot', insightSnapshotSchema);