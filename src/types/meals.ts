export type PreferenceForm = {
  area: string;
  category: string;
};

export type MealPreview = {
  id: string;
  name: string;
  thumbnail: string;
  area?: string;
};

export type MealDetail = MealPreview & {
  category?: string;
  area?: string;
  instructions?: string;
  source?: string;
  youtube?: string;
};

export type Recommendation = {
  meal: MealDetail;
  criteria: PreferenceForm;
};

export type HistoryEntry = {
  id: string;
  meal: MealDetail;
  criteria: PreferenceForm;
  liked: boolean;
  decidedAt: string;
};
