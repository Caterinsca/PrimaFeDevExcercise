import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchPreviewByCategory, fetchPreviewByArea, fetchCategoriesByArea, fetchRecommendation, lookupMeal } from "./services/mealApi";
import { useLocalHistory } from "./hooks/useLocalHistory";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { MealDetail, PreferenceForm } from "./types/meals";
import { RecipePage } from "./components/templates/MainPage";
import { WizardStep } from "./types/props";
import { useReferenceLists } from "./hooks/useReferenceData";

const initialForm: PreferenceForm = {
  area: "",
  category: ""
};

export const App = () => {
  const [step, setStep] = useState<WizardStep>(1);
  const [form, setForm] = useState<PreferenceForm>(initialForm);
  const [recommendation, setRecommendation] = useState<MealDetail | null>(null);
  const [usedCriteria, setUsedCriteria] = useState<PreferenceForm | null>(null);
  const [recommendationError, setRecommendationError] = useState<string | null>(null);

  const debouncedCategory = useDebouncedValue(form.category, 350);
  const { entries, addEntry } = useLocalHistory();

  const { areas, categories, isLoading: referenceLoading, error: referenceError } =
    useReferenceLists();

  const categoriesByAreaQuery = useQuery({
    queryKey: ["categoriesByArea", form.area],
    queryFn: () => fetchCategoriesByArea(form.area),
    enabled: !!form.area,
    staleTime: 5 * 60 * 1000
  });

  const filteredCategories: string[] =
    categoriesByAreaQuery.data && categoriesByAreaQuery.data.length > 0
      ? categoriesByAreaQuery.data
      : categories;

  const categoryTerm = debouncedCategory.trim();
  const bestMatch = useMemo(() => {
    if (!categoryTerm || categoryTerm.length < 2) return "";
    return (
      filteredCategories.find((item) =>
        item.toLowerCase().includes(categoryTerm.toLowerCase())
      ) ?? ""
    );
  }, [filteredCategories, categoryTerm]);

  const previewQuery = useQuery({
    queryKey: ["preview", form.area, bestMatch],
    queryFn: async () => {
      if (!bestMatch || !form.area) return [];
      const [byCategory, byArea] = await Promise.all([
        fetchPreviewByCategory(bestMatch),
        fetchPreviewByArea(form.area)
      ]);
      const byAreaIds = new Set(byArea.map((item) => item.id));
      const intersected = byCategory.filter((item) => byAreaIds.has(item.id));
      return intersected.slice(0, 5);
    },
    enabled: !!bestMatch && !!form.area,
    staleTime: 2 * 60 * 1000
  });

  const previewMeals = previewQuery.data ?? [];
  const previewLoading = previewQuery.isPending && !!bestMatch;

  const recommendationMutation = useMutation({
    mutationFn: fetchRecommendation
  });

  const lookupMutation = useMutation({
    mutationFn: lookupMeal
  });

  const isFetchingRecommendation = recommendationMutation.isPending || lookupMutation.isPending;

  const buildSuggestions = (list: string[], term: string) => {
    if (!term) return list;
    const lower = term.toLowerCase();
    const startsWith = list.filter((item) => item.toLowerCase().startsWith(lower));
    const contains = list.filter(
      (item) => item.toLowerCase().includes(lower) && !item.toLowerCase().startsWith(lower)
    );
    return [...startsWith, ...contains];
  };

  const categorySuggestions = useMemo(
    () => buildSuggestions(filteredCategories, form.category),
    [filteredCategories, form.category]
  );

  const areaSuggestions = useMemo(
    () => buildSuggestions(areas, form.area),
    [areas, form.area]
  );

  const onChange = (patch: Partial<PreferenceForm>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectPreview = (mealId: string) => {
    setRecommendationError(null);
    lookupMutation.mutate(mealId, {
      onSuccess: (meal) => {
        if (!meal) {
          setRecommendationError("Unable to open selected recipe.");
          return;
        }
        setRecommendation(meal);
      },
      onError: (error) => {
        setRecommendationError(error instanceof Error ? error.message : "Unexpected error");
      }
    });
  };

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handleRecommendation = () => {
    setRecommendationError(null);
    setUsedCriteria(null);
    recommendationMutation.mutate(form, {
      onSuccess: (meal) => {
        if (!meal) {
          setRecommendation(null);
          setRecommendationError("No recipe found. Try different filters.");
          return;
        }
        setRecommendation(meal);
        setUsedCriteria(form);
      },
      onError: (error) => {
        setRecommendationError(error instanceof Error ? error.message : "Unexpected error");
      }
    });
  };

  const handleFeedback = (liked: boolean) => {
    if (!recommendation) return;
    addEntry({
      meal: recommendation,
      liked,
      criteria: usedCriteria ?? form
    });
  };

  const disabledSubmit = !form.area || !form.category;

  return (
    <RecipePage
      preferenceProps={{
        step,
        form,
        areas,
        filteredCategories,
        areaSuggestions,
        categorySuggestions,
        areaLoading: referenceLoading,
        categoryLoading: referenceLoading || categoriesByAreaQuery.isPending,
        referenceError,
        previewMeals,
        previewLoading,
        disabledSubmit,
        isFetchingRecommendation,
        onChange,
        onNext: handleNext,
        onBack: handleBack,
        onSubmit: handleRecommendation,
        onSelectPreview: handleSelectPreview
      }}
      recommendationProps={{
        recommendation,
        isLoading: isFetchingRecommendation,
        error: recommendationError,
        onRefresh: handleRecommendation,
        onFeedback: handleFeedback
      }}
      history={entries}
    />
  );
};
