import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/public/registerPage";
import HomePage from "./pages/public/index";


function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}

export default App;