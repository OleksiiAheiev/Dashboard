import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCurrentUser,
  getProviderAvailability,
  login,
  logout,
  register,
} from "./authApi";

export const authQueryKeys = {
  currentUser: ["auth", "current-user"] as const,
  providers: ["auth", "providers"] as const,
};

export const useCurrentUserQuery = () =>
  useQuery({ queryKey: authQueryKeys.currentUser, queryFn: getCurrentUser, retry: false });

export const useProviderAvailabilityQuery = () =>
  useQuery({ queryKey: authQueryKeys.providers, queryFn: getProviderAvailability, retry: false });

export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: login,
    onSuccess: (response) => queryClient.setQueryData(authQueryKeys.currentUser, response),
  });
};

export const useRegisterMutation = () =>
  useMutation({ mutationKey: ["auth", "register"], mutationFn: register });

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: logout,
    onSuccess: () => queryClient.clear(),
  });
};
