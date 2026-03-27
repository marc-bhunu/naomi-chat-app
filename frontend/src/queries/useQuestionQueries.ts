import { keepPreviousData, useQuery } from "@tanstack/react-query";

import baseAxios from "@/api/axios";
import { FaqPageResponse } from "@/types";

export const useGetAllQuestions = (page: number, pageSize: number) => {
  return useQuery<FaqPageResponse>({
    queryKey: ["questions", "all", page, pageSize],
    queryFn: async (): Promise<FaqPageResponse> => {
      const { data } = await baseAxios.get(
        `/faqs?pageNo=${page}&pageSize=${pageSize}`,
      );
      return data;
    },
    placeholderData: keepPreviousData,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
};
