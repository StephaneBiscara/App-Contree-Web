import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomeScreen } from "../screens/HomeScreen";
import { GamesHistoryScreen } from "../screens/GamesHistoryScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { ActiveRoundScreen } from "../screens/ActiveRoundScreen";

const Root = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-dvh max-w-3xl mx-auto p-4 md:p-8">{children}</div>
);

const router = createBrowserRouter([
  { path: "/", element: <Root><HomeScreen/></Root> },
  { path: "/history", element: <Root><GamesHistoryScreen/></Root> },
  { path: "/settings", element: <Root><SettingsScreen/></Root> },
  { path: "/game", element: <Root><ActiveRoundScreen/></Root> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
