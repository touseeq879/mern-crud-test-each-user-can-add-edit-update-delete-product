import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import router from "./components/routes/userRoutes";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <RouterProvider router={router} />;
    </>
  )
}

export default App;