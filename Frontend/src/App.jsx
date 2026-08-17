import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/public/registerPage";
import HomePage from "./pages/public/index";
import DashboardPage from "./pages/private/DashboardPage";

import ProtectedRoute from "./routes/ProtectedRoute";
import PrivateLayout from "./layouts/PrivateLayout";
import PetsPage from "./pages/private/PetsPages";
import NewPetPage from "./pages/private/NewPetPage";


function App() {
  return (
    <Routes>
      {/*Publicas*/}
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/*Protegidas*/}
      <Route
        element={
          <ProtectedRoute>
            <PrivateLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/pets" element={<PetsPage />} />
        <Route path="/pets/new" element={<NewPetPage />} />
      </Route>
    </Routes>
  );
}

export default App;