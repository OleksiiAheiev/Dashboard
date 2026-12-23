import { api } from "../api/axiosInstance";

export type Project = {
  id: string;
  name: string;
  description: string;
  status: string;
  requirements: string | null;
  repository_url: string | null;
  default_branch: string | null;
  metadata: Record<string, unknown>;
};

export type CreateProject = {
  name: string;
  description: string;
  requirements?: string | null;
  repository_url?: string | null;
  default_branch?: string | null;
  metadata?: Record<string, unknown>;
};

export type ProjectTask = {
  id: string;
  project_id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assigned_agent: string | null;
  dependencies: string[];
};

export type CreateTask = {
  title: string;
  description?: string;
  priority?: "low" | "normal" | "high" | "urgent";
};

export async function getProjects(): Promise<Project[]> {
  const { data } = await api.get<Project[]>("/projects");
  return data;
}

export async function createProject(request: CreateProject): Promise<Project> {
  const { data } = await api.post<Project>("/projects", request);
  return data;
}

export async function getProjectTasks(projectId: string): Promise<ProjectTask[]> {
  const { data } = await api.get<ProjectTask[]>(`/projects/${encodeURIComponent(projectId)}/tasks`);
  return data;
}

export async function createProjectTask(
  projectId: string,
  request: CreateTask,
): Promise<ProjectTask> {
  const { data } = await api.post<ProjectTask>(
    `/projects/${encodeURIComponent(projectId)}/tasks`,
    request,
  );
  return data;
}
