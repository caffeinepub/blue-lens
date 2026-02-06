import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppShell from '@/components/layout/AppShell';
import LandingPage from '@/pages/LandingPage';
import MapPage from '@/pages/MapPage';
import ViolationsDashboardPage from '@/pages/ViolationsDashboardPage';
import AnalyticsDashboardPage from '@/pages/AnalyticsDashboardPage';
import AssistantPage from '@/pages/AssistantPage';

const rootRoute = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

const mapRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/map',
  component: MapPage,
});

const violationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/violations',
  component: ViolationsDashboardPage,
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/analytics',
  component: AnalyticsDashboardPage,
});

const assistantRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/assistant',
  component: AssistantPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  mapRoute,
  violationsRoute,
  analyticsRoute,
  assistantRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
