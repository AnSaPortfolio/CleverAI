import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import { toast } from "sonner";

export function useSignUp() {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.signUp(email, password),
  });
}

export function useSignIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.signIn(email, password),

    onSuccess: async (data) => {
      queryClient.removeQueries({
        queryKey: ["messages"],
      });
      queryClient.removeQueries({
        queryKey: ["chats"],
      });

      queryClient.setQueryData(["session"], data.session);

      toast.success("Successfully logged in!");
    },
  });
}

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.signOut(),

    onMutate: async () => {
      await queryClient.cancelQueries();
    },

    onSuccess: async () => {
      queryClient.setQueryData(["session"], null);

      queryClient.removeQueries({
        queryKey: ["messages"],
      });

      queryClient.removeQueries({
        queryKey: ["chats"],
      });

      toast.success("Successfully signed out!");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: () => authService.getSession(),
    staleTime: 60_000 * 5,
  });
}
