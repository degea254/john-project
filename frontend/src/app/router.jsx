import { createBrowserRouter, Navigate } from "react-router";
import DashboardLayout from "../layouts/DashboardLayout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ServicesPage from "../features/services/pages/ServicesPage";
import CategoriesPage from "../features/categories/pages/CategoriesPage";
import SalesPage from "../features/sales/pages/SalesPage";
import TransactionsPage from "../features/transactions/pages/TransactionsPage";
import CustomersPage from "../features/customers/pages/CustomersPage";
import ExpensesPage from "../features/expenses/pages/ExpensesPage";
import ReportsPage from "../features/reports/pages/ReportsPage";
import SettingsPage from "../features/settings/pages/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "services",
        element: <ServicesPage />,
      },
      {
        path: "categories",
        element: <CategoriesPage />,
      },

      {
        path: "sales",
        element: <SalesPage />,
      },

      {
        path: "transactions",
        element: <TransactionsPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "expenses",
        element: <ExpensesPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ],
  },
]);
