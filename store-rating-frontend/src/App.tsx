import "./index.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminLayout from "./layouts/AdminLayout";
import Users from "./pages/admin/Users";
import Stores from "./pages/admin/Stores";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminDashboard from "./pages/admin/Dashboard";
import AddStore from "./pages/admin/AddStore";
import AddUser from "./pages/admin/AddUser";
import UserLayout from "./layouts/UserLayout";
import UserStores from "./pages/user/UserStores";
import OwnerLayout from "./layouts/OwnerLayout";
import ChangePassword from "./pages/auth/ChangePassword";
import OwnerDashboard from "./pages/owner/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<AdminDashboard />}
          />
          <Route
            path="add-user"
            element={<AddUser />}
          />

          <Route
            path="add-store"
            element={<AddStore />}
          />
          <Route
            path="users"
            element={<Users />}
          />

          <Route
            path="stores"
            element={<Stores />}
          />
        </Route>

        <Route
          path="/user"
          element={
            <ProtectedRoute
              roles={["USER"]}
            >
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="stores"
            element={<UserStores />}
          />
          <Route
            path="change-password"
            element={
              <ChangePassword />
            }
          />
        </Route>

        <Route
          path="/owner"
          element={
            <ProtectedRoute
              roles={["OWNER"]}
            >
              <OwnerLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <OwnerDashboard />
            }
          />

          <Route
            path="change-password"
            element={
              <ChangePassword />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;