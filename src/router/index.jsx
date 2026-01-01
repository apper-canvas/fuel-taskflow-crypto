import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "@/components/organisms/Layout";

const HomePage = lazy(() => import("@/components/pages/HomePage"));
const TodayPage = lazy(() => import("@/components/pages/TodayPage"));
const UpcomingPage = lazy(() => import("@/components/pages/UpcomingPage"));
const CategoryPage = lazy(() => import("@/components/pages/CategoryPage"));
const NotFound = lazy(() => import("@/components/pages/NotFound"));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
    <div className="text-center space-y-4">
      <svg className="animate-spin h-12 w-12 text-primary mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    </div>
  </div>
);

const mainRoutes = [
  {
    path: "",
    index: true,
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <HomePage />
      </Suspense>
    ),
  },
  {
    path: "today",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <TodayPage />
      </Suspense>
    ),
  },
  {
    path: "upcoming",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <UpcomingPage />
      </Suspense>
    ),
  },
  {
    path: "category/:categoryId",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <CategoryPage />
      </Suspense>
    ),
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <NotFound />
      </Suspense>
    ),
  },
];

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: mainRoutes,
  },
];

export const router = createBrowserRouter(routes);