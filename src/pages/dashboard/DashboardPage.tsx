import { useState, type FormEvent } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { authPath } from "../../routes/paths";
import { useCurrentUserQuery, useLogoutMutation } from "../../services/authQueries";
import { useCreateProjectMutation, useCreateProjectTaskMutation, useProjectTasksQuery, useProjectsQuery } from "../../services/factoryQueries";

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = useCurrentUserQuery().data?.user;
  const logout = useLogoutMutation();
  const projects = useProjectsQuery();
  const createProject = useCreateProjectMutation();
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const tasks = useProjectTasksQuery(selectedProjectId);
  const createTask = useCreateProjectTaskMutation(selectedProjectId);

  const handleCreateProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(event.currentTarget);
    createProject.mutate(
      {
        name: String(values.get("name") ?? "").trim(),
        description: String(values.get("description") ?? "").trim(),
      },
      { onSuccess: () => form.reset() },
    );
  };

  const handleCreateTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(event.currentTarget);
    createTask.mutate(
      { title: String(values.get("title") ?? "").trim() },
      { onSuccess: () => form.reset() },
    );
  };

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => navigate(authPath("uk", "login", "light"), { replace: true }),
    });
  };

  return (
    <Stack spacing={3} sx={{ maxWidth: 920, mx: "auto", p: { xs: 2, sm: 4 } }}>
      <Stack alignItems={{ xs: "stretch", sm: "center" }} direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={2}>
        <div>
          <Typography component="h1" variant="h4">Projects</Typography>
          <Typography color="text.secondary">Signed in as {user?.displayName}</Typography>
        </div>
        <Button disabled={logout.isPending} onClick={handleLogout} variant="outlined">Sign out</Button>
      </Stack>

      <Card variant="outlined">
        <CardContent>
          <Typography component="h2" gutterBottom variant="h6">Create a project</Typography>
          <Stack component="form" direction={{ xs: "column", sm: "row" }} onSubmit={handleCreateProject} spacing={1.5}>
            <TextField fullWidth label="Project name" name="name" required />
            <TextField fullWidth label="Description" name="description" required />
            <Button disabled={createProject.isPending} type="submit" variant="contained">Create</Button>
          </Stack>
          {createProject.isError && <Alert severity="error" sx={{ mt: 2 }}>Could not create project.</Alert>}
        </CardContent>
      </Card>

      <section>
        <Typography component="h2" gutterBottom variant="h6">Your projects</Typography>
        {projects.isPending && <CircularProgress size={28} />}
        {projects.isError && <Alert severity="error">Could not load projects. Check that the Factory API is running.</Alert>}
        {projects.data?.length === 0 && <Typography color="text.secondary">No projects yet.</Typography>}
        <Stack spacing={1.5}>
          {projects.data?.map((project) => (
            <Card key={project.id} variant="outlined">
              <CardContent>
                <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={2}>
                  <div>
                    <Typography variant="subtitle1">{project.name}</Typography>
                    <Typography color="text.secondary" variant="body2">{project.description}</Typography>
                  </div>
                  <Button onClick={() => setSelectedProjectId(selectedProjectId === project.id ? "" : project.id)}>
                    {selectedProjectId === project.id ? "Hide tasks" : "Tasks"}
                  </Button>
                </Stack>
                {selectedProjectId === project.id && (
                  <Stack spacing={1.5} sx={{ mt: 2 }}>
                    <Divider />
                    <Stack component="form" direction={{ xs: "column", sm: "row" }} onSubmit={handleCreateTask} spacing={1}>
                      <TextField fullWidth label="New task" name="title" required size="small" />
                      <Button disabled={createTask.isPending} type="submit" variant="outlined">Add task</Button>
                    </Stack>
                    {tasks.isPending && <CircularProgress size={24} />}
                    {tasks.isError && <Alert severity="error">Could not load tasks.</Alert>}
                    {tasks.data?.map((task) => (
                      <Typography key={task.id} variant="body2">{task.title} · {task.status}</Typography>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      </section>
    </Stack>
  );
}
