import { createBrowserRouter } from "react-router";
import App from "../App";
import ErrorPage from "../ErrorPage";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import AuthGuard from "./AuthGuard";
import Dashboard from "../features/Dashboard/Dashboard";
import GuestGuard from "./GuestGuard";
import TicketDetails from "../features/Dashboard/TicketDetail";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <AuthGuard />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: '/tickets/:id',
                element: <TicketDetails />,
            }
        ],
        errorElement: <ErrorPage />,
    },
    {
        path: "/login",
        element: <GuestGuard />,
        children: [
            {
                index: true,
                element: <Login />,
            }
        ]
    },
    {
        path: "/register",
        element: <GuestGuard />,
        children: [
            {
                index: true,
                element: <Register />,
            }
        ]
    }
])