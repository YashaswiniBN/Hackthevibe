import mongoose from 'mongoose';

export interface IIntegrationConfig {
  _id?: string;
  projectId: string;
  type: 'jira' | 'slack' | 'github';
  isActive: boolean;
  credentials: {
    // Encrypted credential storage
    accessToken?: string;
    refreshToken?: string;
    apiKey?: string;
    webhookSecret?: string;
  };
  settings: {
    jira?: {
      serverUrl: string;
      projectKey: string;
      issueTypes: string[];
    };
    slack?: {
      workspaceId: string;
      channelIds: string[];
      botUserId: string;
    };
    github?: {
      owner: string;
      repo: string;
      webhookUrl?: string;
    };
  };
  lastSyncAt?: Date;
  syncStatus: 'healthy' | 'error' | 'never_synced';
  syncErrorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const integrationConfigSchema = new mongoose.Schema<IIntegrationConfig>({
  projectId: { type: String, required: true },
  type: { 
    type: String, 
    required: true,
    enum: ['jira', 'slack', 'github']
  },
  isActive: { type: Boolean, default: true },
  credentials: {
    accessToken: { type: String },
    refreshToken: { type: String },
    apiKey: { type: String },
    webhookSecret: { type: String }
  },
  settings: {
    jira: {
      serverUrl: String,
      projectKey: String,
      issueTypes: [String]
    },
    slack: {
      workspaceId: String,
      channelIds: [String],
      botUserId: String
    },
    github: {
      owner: String,
      repo: String,
      webhookUrl: String
    }
  },
  lastSyncAt: { type: Date },
  syncStatus: { 
    type: String, 
    enum: ['healthy', 'error', 'never_synced'],
    default: 'never_synced'
  },
  syncErrorMessage: { type: String }
}, {
  timestamps: true
});

// Indexes for performance
integrationConfigSchema.index({ projectId: 1, type: 1 });
integrationConfigSchema.index({ isActive: 1, syncStatus: 1 });

export const IntegrationConfig = mongoose.model<IIntegrationConfig>('IntegrationConfig', integrationConfigSchema);