export interface SavedPrompt {
  id: string;
  organizationId: string;
  userId: string;
  userQuery: string;
  aiResponse: string;
  createdAt: any;
  tags?: string[];
}

