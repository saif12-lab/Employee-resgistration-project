import { createBrowserRouter } from "react-router";
import App from "../App";
import LoginForm from "../Component/LoginForm";
import Dashboard from "../Component/Dashboard";


const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "",
        Component: LoginForm
      },
      {
        path: "/Dashboard",
        Component: Dashboard
      }
    ]
  },
]);

export default router;