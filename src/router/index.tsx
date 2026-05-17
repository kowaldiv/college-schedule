import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import { DASHBOARD_PAGES } from "../config/pages-url.config";
import { LoadingPage } from "../pages/LoadingPage";

const WelcomePage = lazy(() => import("@/src/pages/welcome/WelcomePage"));
const SchedulePage = lazy(() => import("@/src/pages/schedule/SchedulePage"));

export function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingPage />}>{children}</Suspense>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const router = createBrowserRouter([
  {
    path: DASHBOARD_PAGES.SCHEDULE_PAGE,
    element: (
      <LazyPage>
        <WelcomePage />
      </LazyPage>
    ),
  },
  {
    path: DASHBOARD_PAGES.HOME,
    element: (
      <LazyPage>
        <SchedulePage />
      </LazyPage>
    ),
  },
]);
