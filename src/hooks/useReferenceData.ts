import { useQuery } from "@tanstack/react-query";
import { fetchAreas, fetchCategories } from "../services/mealApi";

export const useReferenceLists = () => {
  const query = useQuery({
    queryKey: ["reference"],
    queryFn: async () => {
      const [areasList, categoriesList] = await Promise.all([fetchAreas(), fetchCategories()]);
      return {
        areas: [...areasList].sort(),
        categories: [...categoriesList].sort()
      };
    },
    staleTime: 5 * 60 * 1000
  });

  return {
    areas: query.data?.areas ?? [],
    categories: query.data?.categories ?? [],
    isLoading: query.isPending,
    error: query.isError ? (query.error as Error).message : null
  };
};
