import { useMutation } from "@tanstack/react-query";
import { login, register } from "./authApi";

export const useLoginMutation = () =>
  useMutation({ mutationKey: ["auth", "login"], mutationFn: login });

export const useRegisterMutation = () =>
  useMutation({ mutationKey: ["auth", "register"], mutationFn: register });
