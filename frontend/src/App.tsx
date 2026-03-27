import { Route, Routes } from "react-router-dom";
import { ResetPasswordPage } from "./pages/resetpassword";
import PrivateRoute from "./components/PrivateRoute";
import { LoginPage } from "@/pages/login.tsx";
import IndexPage from "@/pages/index";
import { RegisterPage } from "@/pages/register";
import { VerifyEmailPage } from "@/pages/verify";
import { ForgotPasswordPage } from "@/pages/forgotpassword";
import {DashboardPage} from "@/pages/dashboard.tsx";

function App() {
    return (
        <Routes>
            <Route element={<IndexPage />} path="/" />
            <Route element={<LoginPage />} path="/login" />
            <Route element={<RegisterPage />} path="/register" />
            <Route element={<ForgotPasswordPage />} path="/forgot-password" />
            <Route element={<ResetPasswordPage />} path="/reset-password/:token" />
            <Route element={<PrivateRoute />}>
                <Route element={<VerifyEmailPage />} path="/verify" />
            </Route><Route element={<PrivateRoute />}>
                <Route element={<DashboardPage />} path="/dashboard" />
            </Route>

            <Route element={<div>404 Not Found</div>} path="*" />
        </Routes>
    );
}

export default App;
