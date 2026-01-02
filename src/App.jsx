import { RouterProvider, createHashRouter } from "react-router-dom";
import "./App.css";
import Layout from "./Pages/Layout/Layout";
import Meals from "./Components/Meals/Meals";
import MealDetails from "./Pages/MealDetails/MealDetails";
import { HeroUIProvider } from "@heroui/react";

function App() {
  const router = createHashRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Meals />,
        },
        {
          path: "category/:category",
          element: <Meals />,
        },
      ],
    },
    {
      path: "mealdetails/:id",
      element: <MealDetails />,
    },
  ]);

  return (
    <>
      <HeroUIProvider>
        <RouterProvider router={router} />
      </HeroUIProvider>
    </>
  );
}

export default App;
