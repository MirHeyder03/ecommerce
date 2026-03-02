import { HomePage } from "@/pages/Home";
import { LoginPage } from "@/pages/Login";
import { NotFound } from "@/pages/NotFound";
import { routePaths } from "@/shared/config";
import { AppRoutes } from "@/shared/config/router/routePaths";
import type { RouteProps } from "react-router";

export const routeConfig: RouteProps[] = [
  { path: routePaths[AppRoutes.HOME], element: <HomePage /> },
  { path: routePaths[AppRoutes.LOGIN], element: <LoginPage /> },
  { path: routePaths[AppRoutes.NOT_FOUND], element: <NotFound /> },
];
