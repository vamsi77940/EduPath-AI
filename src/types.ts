export interface College {
  id: number;
  name: string;
  location: string;
  cutoff_rank: number;
  annual_fees: number;
  rating: number;
  type: string;
  category: string;
  courses: string[];
  description: string;
  score?: number;
}

export interface UserPreferences {
  rank: number;
  budget: number;
  location: string;
  category?: string;
}
