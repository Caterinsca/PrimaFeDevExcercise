import axios from "axios";
import { MealPreview, PreferenceForm } from "../types/meals";

const api = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1/",
  timeout: 8000,
  headers: {
    Accept: "application/json"
  }
});

const toError = (error: unknown, action: string): never => {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      throw new Error(`${action} timed out. Please retry.`);
    }
    const status = error.response?.status;
    const statusInfo = status ? ` (status ${status})` : "";
    throw new Error(`${action} failed${statusInfo}. Please try again.`);
  }
  throw new Error(`${action} failed due to an unexpected error.`);
};

type MealListItem = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

const mapListItem = (item: MealListItem): MealPreview => ({
  id: item.idMeal,
  name: item.strMeal,
  thumbnail: item.strMealThumb
});

const fetchList = async (endpoint: string, key: string) => {
  try {
    const response = await api.get(endpoint);
    const meals = response.data?.meals ?? [];
    return meals.map((item: Record<string, string>) => item[key]).filter(Boolean);
  } catch (error) {
    toError(error, "Loading reference data");
    return [];
  }
};

export const fetchAreas = async () => fetchList("list.php?a=list", "strArea");
export const fetchCategories = async () => fetchList("list.php?c=list", "strCategory");

const filterBy = async (type: "a" | "c", value: string) => {
  if (!value) return [];
  try {
    const response = await api.get(`filter.php?${type}=${encodeURIComponent(value)}`);
    const meals: MealListItem[] = response.data?.meals ?? [];
    return meals.map(mapListItem);
  } catch (error) {
    toError(error, `Filtering by ${type === "a" ? "area" : "category"}`);
    return [];
  }
};

export const fetchCategoriesByArea = async (area: string) => {
  if (!area) return [];
  try {
    const mealsInArea = await filterBy("a", area);
    const limited = mealsInArea.slice(0, 20);
    const details = await Promise.all(
      limited.map(async (meal) => {
        const response = await api.get(`lookup.php?i=${meal.id}`);
        return response.data?.meals?.[0];
      })
    );
    const categories = new Set(
      details
        .map((detail: any) => detail?.strCategory)
        .filter((cat): cat is string => Boolean(cat))
    );
    return Array.from(categories).sort();
  } catch (error) {
    toError(error, "Loading categories for selected area");
    return [];
  }
};

export const lookupMeal = async (id: string) => {
  try {
    const response = await api.get(`lookup.php?i=${id}`);
    const meal = response.data?.meals?.[0];
    if (!meal) return null;

    return {
      id: meal.idMeal,
      name: meal.strMeal,
      thumbnail: meal.strMealThumb,
      category: meal.strCategory,
      area: meal.strArea,
      instructions: meal.strInstructions,
      source: meal.strSource,
      youtube: meal.strYoutube
    };
  } catch (error) {
    toError(error, "Loading meal details");
    return null;
  }
};

const intersectCandidates = (sets: MealPreview[][]) => {
  if (sets.length === 0) return [];
  return sets.reduce((acc, current) => {
    const currentIds = new Set(current.map((item) => item.id));
    return acc.filter((item) => currentIds.has(item.id));
  });
};

export const fetchPreviewByCategory = async (category: string) => filterBy("c", category);

export const fetchPreviewByArea = async (area: string) => filterBy("a", area);

export const fetchRecommendation = async (criteria: PreferenceForm) => {
  const [area, category] = await Promise.all([
    filterBy("a", criteria.area),
    filterBy("c", criteria.category)
  ]);

  const sets = { area, category };
  const nonEmptySets = Object.values(sets).filter((set) => set.length > 0);
  let candidates: MealPreview[] = [];

  if (nonEmptySets.length > 0) {
    candidates = intersectCandidates(nonEmptySets);
  }

  if (candidates.length === 0 && criteria.area && criteria.category) {
    const combo = intersectCandidates([area, category]);
    if (combo.length > 0) candidates = combo;
  }

  if (candidates.length === 0) {
    if (criteria.area && area.length > 0) candidates = area;
    else if (criteria.category && category.length > 0) candidates = category;
  }

  if (candidates.length === 0) {
    try {
      const random = await api.get("random.php");
      const meal = random.data?.meals?.[0];
      return meal
        ? {
            id: meal.idMeal,
            name: meal.strMeal,
            thumbnail: meal.strMealThumb,
            category: meal.strCategory,
            area: meal.strArea,
            instructions: meal.strInstructions,
            source: meal.strSource,
            youtube: meal.strYoutube
          }
        : null;
    } catch (error) {
      toError(error, "Fetching a random recipe");
    }
  }

  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  return lookupMeal(pick.id);
};
