import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/axios";
import { useSession } from "./auth";

type SendMessageInput = {
  message: string;
  chatId?: string;
};

type SendMessageResponse = {
  chatId: string;
  title: string;
  answer: string;
  interactionId: string;
};

type Message = {
  id: string;
  chat_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

type EditTitleInput = {
  chatId: string;
  title: string;
};

type DeleteChatInput = {
  chatId: string;
  userId: string;
};

export function useSendMessage() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: async (input: SendMessageInput) => {
      const { data } = await api.post<SendMessageResponse>("/chat", input);

      return data;
    },
    onMutate: (input) => {
      if (!input.chatId) return;

      const prevMessages =
        queryClient.getQueryData<Message[]>([
          "messages",
          input.chatId,
          session?.user.id,
        ]) ?? [];

      queryClient.setQueryData<Message[]>(
        ["messages", input.chatId, session?.user.id],
        [
          ...prevMessages,
          {
            id: crypto.randomUUID(),
            chat_id: input.chatId,
            role: "user",
            content: input.message,
            created_at: new Date().toISOString(),
          },
        ],
      );
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", data.chatId, session?.user.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["chats", session?.user.id],
      });
    },
  });
}

export function useMessages(chatId: string) {
  const { data: session } = useSession();
  return useQuery({
    queryKey: ["messages", chatId, session?.user.id],
    queryFn: async () => {
      const { data } = await api.get<Message[]>(`/chats/${chatId}/messages`);
      return data;
    },
    enabled: Boolean(chatId && session?.user.id),
  });
}

export function useDeleteChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ chatId }: DeleteChatInput) => api.delete(`/chats/${chatId}`),

    onSuccess: (_, { chatId, userId }) => {
      queryClient.invalidateQueries({
        queryKey: ["chats", userId],
      });

      queryClient.removeQueries({
        queryKey: ["messages", chatId, userId],
      });
    },
  });
}

export function useEditChatTitle() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: async ({ chatId, title }: EditTitleInput) => {
      const { data } = await api.patch(`/chat/${chatId}/title`, {
        title: title,
      });

      return data;
    },
    onSuccess: () => {
      const userId = session?.user.id;

      if (!userId) return;

      queryClient.invalidateQueries({
        queryKey: ["chats", userId],
      });
    },
  });
}
