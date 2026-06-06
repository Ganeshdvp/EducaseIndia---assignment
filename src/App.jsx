import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { MainPage } from "./components/MainPage";
import { LoginPage } from "./components/LoginPage";
import { CreatePage } from "./components/CreatePage";
import { AccountPage } from "./components/AccountPage";


function App() {

    const router = createBrowserRouter([
    {
      path: "/",
      element: <MainPage />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/create",
      element: <CreatePage />,
    },
    {
      path: "/account",
      element: <AccountPage />,
    },
  ]);


  return (
    <>
      <section className="flex justify-center items-center p-4">
        <RouterProvider router={router} />
      </section>
    </>
  );
}

export default App;
