import { useMutation, useQueryClient } from "@tanstack/react-query";

import baseAxios from "@/api/axios";
import {
  CreateKnowledgeBaseQuestionRequest,
  KnowledgeBaseQuestionResponse,
} from "@/types";

type UpdateQuestionPayload = {
  id: string;
  payload: CreateKnowledgeBaseQuestionRequest;
};

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      payload: CreateKnowledgeBaseQuestionRequest,
    ): Promise<KnowledgeBaseQuestionResponse> => {
      const { data } = await baseAxios.post("/faqs/admin", payload);

      return data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["questions", "all"] });
    },
  });
};

export const useUpdateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: UpdateQuestionPayload): Promise<KnowledgeBaseQuestionResponse> => {
      const { data } = await baseAxios.put(`/faqs/admin/${id}`, payload);

      return data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["questions", "all"] });
    },
  });
};

export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<string> => {
      await baseAxios.delete(`/faqs/admin/${id}`);

      return id;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["questions", "all"] });
    },
  });
};
