import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "../api/auth.service";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";

export const useAuth = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const userQuery = useQuery({
    queryKey: ["auth-user"],
    queryFn: authService.getCurrentUser,
    retry: false,
    staleTime: Infinity,
  });

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: async (data) => {
      await SecureStore.setItemAsync("auth_token", data.token);
      queryClient.setQueryData(["auth-user"], data.user);
      router.replace("/");
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: async () => {
      await SecureStore.deleteItemAsync("auth_token");
      queryClient.setQueryData(["auth-user"], null);
      router.replace("/login");
    },
  });

  return {
    user: userQuery.data,
    isLoading: userQuery.isLoading,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout: logoutMutation.mutate,
  };
};
