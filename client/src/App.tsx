import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "./context/AuthProvider";
import Navbar from "./components/Navbar";
import TasksPage from "./pages/TasksPage";
import TaskFormPage from "./pages/TaskFormPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="container mx-auto">
          <Routes>
            {/* Rutas Publicas */}
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />

            {/* Rutas Protegidas */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<TasksPage filter="pending" />} />
              <Route path="/tasks" element={<TasksPage filter="all" />} />
              <Route path="/tasks/new" element={<TaskFormPage />} />
              <Route path="/tasks/edit/:id" element={<TaskFormPage />} />
            </Route>
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
