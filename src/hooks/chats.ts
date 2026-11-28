import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/axios";
import { useSession } from "./auth";

export type Chat = {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
  updated_at: string;
  is_pinned: boolean;
};

export function useCreateChat() {
  return useMutation({
    mutationFn: (title: string) => api.post("/chats", { title }),
  });
}

export function useChats() {
  const { data: session } = useSession();

  const userId = session?.user.id;

  return useQuery({
    queryKey: ["chats", userId],
    queryFn: async () => {
      const { data } = await api.get<Chat[]>("/chats");
      return data;
    },
    enabled: Boolean(userId),
    staleTime: 60_000,
  });
}

export function usePinChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      chatId,
      isPinned,
    }: {
      chatId: string;
      isPinned: boolean;
      userId: string;
    }) => api.patch(`/chats/${chatId}/pin`, { isPinned }),

    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({
        queryKey: ["chats", userId],
      });
    },
  });
}
