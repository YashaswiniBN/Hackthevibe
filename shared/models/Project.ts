import mongoose from 'mongoose';

export interface IProject {
  _id?: string;
  name: string;
  description?: string;
  teamId: string;
  integrations: {
    jira?: {
      projectKey: string;
      url: string;
    };
    github?: {
      owner: string;
      repo: string;
    };
    slack?: {
      channelId: string;
      channelName: string;
    };
  };
  status: 'active' | 'paused' | 'completed';
  riskScore: number;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new mongoose.Schema<IProject>({
  name: { type: String, required: true },
  description: { type: String },
  teamId: { type: String, required: true },
  integrations: {
    jira: {
      projectKey: String,
      url: String
    },
    github: {
      owner: String,
      repo: String
    },
    slack: {
      channelId: String,
      channelName: String
    }
  },
  status: { 
    type: String, 
    enum: ['active', 'paused', 'completed'], 
    default: 'active' 
  },
  riskScore: { type: Number, default: 0, min: 0, max: 100 }
}, {
  timestamps: true
});

// Indexes for performance
projectSchema.index({ teamId: 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ riskScore: -1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);