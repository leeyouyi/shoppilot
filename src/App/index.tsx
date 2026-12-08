import { createHashRouter, RouterProvider } from "react-router-dom";
import Root from "./Root";
// 3️⃣ Router singleton created
const router = createHashRouter([{ path: "*", Component: Root }]);

// 4️⃣ RouterProvider added
const App = (): JSX.Element => {
  return <RouterProvider router={router} />;
};

export default App;
