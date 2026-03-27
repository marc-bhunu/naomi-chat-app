import { useMutation } from "@tanstack/react-query";

import baseAxios from "@/api/axios";
import { ChatMessageResponse, CreateChatMessageRequest } from "@/types";

type SendChatMessagePayload = {
  sessionId: string;
  payload: CreateChatMessageRequest;
};

export const useSendChatMessage = () => {
  return useMutation({
    mutationFn: async ({
      sessionId,
      payload,
    }: SendChatMessagePayload): Promise<ChatMessageResponse> => {
      const { data } = await baseAxios.post(`/chat/${sessionId}`, payload);

      return data;
    },
  });
};
