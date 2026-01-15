import "./App.css";
import SignInPage from "./pages/signIn.jsx";
import SignUpPage from "./pages/signUp.jsx";
import ErrorPage from "./pages/error.jsx";
import DashboardPage from "./pages/dashboard.jsx";
import BalancePage from "./pages/balance.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <DashboardPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/register",
      element: <SignUpPage />,
    },
    {
      path: "/balance",
      element: <BalancePage />,
    },
  ]);

  return (
    <>
      {/* TOAST GLOBAL */}
      <Toaster position="bottom-left" />

      {/* ROUTER */}
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;
