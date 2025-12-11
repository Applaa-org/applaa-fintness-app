import * as React from 'react'
import { 
  createRouter, 
  RouterProvider, 
  createRootRoute, 
  createRoute as createTanStackRoute, 
  Outlet 
} from '@tanstack/react-router'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "./pages/Index";
import Exercises from "./pages/Exercises";
import ExerciseDetail from "./pages/ExerciseDetail";
import Workouts from "./pages/Workouts";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

// Create root route
const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  ),
})

// Create index route
const indexRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
})

// Create exercises route
const exercisesRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/exercises',
  component: Exercises,
})

// Create exercise detail route
const exerciseDetailRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/exercises/$exerciseId',
  component: ExerciseDetail,
})

// Create workouts route
const workoutsRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/workouts',
  component: Workouts,
})

// Create progress route
const progressRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/progress',
  component: Progress,
})

// Create profile route
const profileRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: Profile,
})

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  exercisesRoute,
  exerciseDetailRoute,
  workoutsRoute,
  progressRoute,
  profileRoute,
])

// Create router with proper TypeScript configuration
const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent' as const,
  defaultPreloadStaleTime: 0,
})

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => <RouterProvider router={router} />

export default App;