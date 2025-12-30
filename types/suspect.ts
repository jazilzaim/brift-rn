export interface Suspect {
  id: string;
  organizationId: string;
  name: string;
  aliases?: string[];
  age?: number;
  physicalDescription?: string;
  behaviors: string[];
  details: string;
  notes?: string;
  createdBy: string;
  createdByUsername: string;
  createdAt: any;
  updatedAt: any;
  tags?: string[];
}

export interface SuspectFormData {
  name: string;
  aliases: string;
  age: string;
  physicalDescription: string;
  behaviors: string;
  details: string;
  notes: string;
  tags: string;
}

