import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createProject,
  createProjectTask,
  getProjectTasks,
  getProjects,
  type CreateProject,
  type CreateTask,
} from "./factoryApi";

export const factoryQueryKeys = {
  projects: ["projects"] as const,
  projectTasks: (projectId: string) => ["projects", projectId, "tasks"] as const,
};

export const useProjectsQuery = () =>
  useQuery({ queryKey: factoryQueryKeys.projects, queryFn: getProjects });

export const useProjectTasksQuery = (projectId: string) =>
  useQuery({
    queryKey: factoryQueryKeys.projectTasks(projectId),
    queryFn: () => getProjectTasks(projectId),
    enabled: Boolean(projectId),
  });

export const useCreateProjectMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateProject) => createProject(request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: factoryQueryKeys.projects }),
  });
};

export const useCreateProjectTaskMutation = (projectId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateTask) => createProjectTask(projectId, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: factoryQueryKeys.projectTasks(projectId) }),
  });
};
