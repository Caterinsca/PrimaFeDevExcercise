import { HistoryEntry, MealDetail, MealPreview, PreferenceForm } from "./meals";

export type SelectFieldProps = {
  label: string;
  options: string[];
  placeholder?: string;
  value: string;
  isLoading?: boolean;
  onChange: (value: string) => void;
  searchable?: boolean;
  suggestions?: string[];
  onClear?: () => void;
};

export type WizardStep = 1 | 2;

export type PreferenceCardProps = {
  step: WizardStep;
  form: PreferenceForm;
  areas: string[];
  filteredCategories: string[];
  areaSuggestions: string[];
  categorySuggestions: string[];
  areaLoading: boolean;
  categoryLoading: boolean;
  referenceError: string | null;
  previewMeals: MealPreview[];
  previewLoading: boolean;
  disabledSubmit: boolean;
  isFetchingRecommendation: boolean;
  onChange: (patch: Partial<PreferenceForm>) => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  onSelectPreview: (id: string) => void;
};

export type CategoryFieldProps = {
  label?: string;
  helperText?: string;
  placeholder?: string;
  value: string;
  suggestions: string[];
  isLoading?: boolean;
  onChange: (value: string) => void;
  hideLabel?: boolean;
  onClear?: () => void;
};

export type PreviewListProps = {
  meals: MealPreview[];
  isLoading: boolean;
  onSelect: (id: string) => void;
};

export type RecommendationCardProps = {
  recommendation: MealDetail | null;
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
  onFeedback: (liked: boolean) => void;
};

export type HistoryPanelProps = {
  history: HistoryEntry[];
};

export type MainPageProps = {
  preferenceProps: PreferenceCardProps;
  recommendationProps: RecommendationCardProps;
  history: HistoryEntry[];
};
