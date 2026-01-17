// Domain entities for Keto Tracker
// These interfaces represent the core business objects

export interface User {
  id: string;
  firstName: string | null;
  lastName: string | null;
  email: string;
  birthDate: Date | null;
  initialWeightKg: number | null;
  bottleSizeMl: 500 | 1000;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WeightEntry {
  id: string;
  userId: string;
  weightKg: number;
  recordedAt: Date;
  createdAt: Date;
}

export interface WaterIntake {
  id: string;
  userId: string;
  quantityMl: number;
  recordedAt: Date;
  createdAt: Date;
}

export interface KetoSession {
  id: string;
  userId: string;
  startedAt: Date;
  endedAt: Date | null;
  isActive: boolean;
  createdAt: Date;
}

export interface WeightTrends {
  avg3Days: number | null;
  avg7Days: number | null;
  latestWeight: number | null;
  weightChange7d: number | null;
}

// Keto day information (static content)
export interface KetoDayInfo {
  day: number;
  title: string;
  bodyChanges: string;
  energy: 'low' | 'medium' | 'high';
  hunger: 'low' | 'medium' | 'high';
  mentalClarity: 'low' | 'medium' | 'high';
  symptoms: string[];
  tips: string[];
}
