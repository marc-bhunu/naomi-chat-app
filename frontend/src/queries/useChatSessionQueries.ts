import { useQuery } from "@tanstack/react-query";

import baseAxios from "@/api/axios";
import { ChatSessionResponse } from "@/types";

export const useGetChatSessions = () => {
  return useQuery<ChatSessionResponse[]>({
    queryKey: ["chat-sessions", "all"],
    queryFn: async (): Promise<ChatSessionResponse[]> => {
      const { data } = await baseAxios.get("/chat-session");

      return data;
    },
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });
};
