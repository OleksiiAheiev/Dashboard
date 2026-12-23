import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { AppRouter } from "./routes/router";
import { ThemeProvider } from '@utils/providers/ThemeProvider/ThemeProvider';
import { GlobalStyle } from '@utils/styles/GlobalStyles';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <GlobalStyle />
        <AppRouter />
      </ThemeProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>

  )
}
