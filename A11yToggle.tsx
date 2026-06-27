export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO string or date
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  category: 'assignment' | 'meeting' | 'bill' | 'interview' | 'other';
  completed: boolean;
  estimatedHours: number;
  steps?: { text: string; completed: boolean }[];
  aiPriorityReason?: string;
}

export interface EmergencyResource {
  id: string;
  name: string;
  category: 'medical' | 'fire' | 'police' | 'shelter' | 'mental-health' | 'roadside' | 'utility';
  phone: string;
  description: string;
  instructions: string[];
}

export interface CrisisGuidance {
  title: string;
  immediateSteps: string[];
  whatToAvoid: string[];
  isEmergency: boolean;
}

export interface Recommendation {
  id: string;
  title: string;
  impact: string;
  timeEstimate: string;
  actionType: 'task' | 'break' | 'exercise' | 'prep';
}
