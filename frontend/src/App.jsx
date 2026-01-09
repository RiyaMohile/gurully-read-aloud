import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Practice from "./pages/practice";
import ReadAloudList from "./pages/readAloudList";
import ReadAloudPlayer from "./pages/readAloudPlayer";
import MainLayout from "./layouts/mainLayout";

const PrivateRoute = ({ children }) => {
  return localStorage.getItem("login") ? children : <Navigate to="/" />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/practice" element={<Practice />}>
            {/* TABLE */}
            <Route index element={<ReadAloudList />} />

            {/* 🔥 THIS IS REQUIRED */}
            <Route
              path="read-aloud/:id"
              element={<ReadAloudPlayer />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
