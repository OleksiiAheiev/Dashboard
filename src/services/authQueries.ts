import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCurrentUser, getProviderAvailability, logout } from "./authApi";

export const authQueryKeys = {
  currentUser: ["auth", "current-user"] as const,
  providers: ["auth", "providers"] as const,
};

export const useCurrentUserQuery = () =>
  useQuery({ queryKey: authQueryKeys.currentUser, queryFn: getCurrentUser, retry: false });

export const useProviderAvailabilityQuery = () =>
  useQuery({ queryKey: authQueryKeys.providers, queryFn: getProviderAvailability, retry: false });

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: logout,
    onSuccess: () => queryClient.clear(),
  });
};
