import { Navigate, Route, Routes } from "react-router-dom";
import ExamplePage from "../pages/example";

export default function Router() {
    return (
        <Routes>
            <Route exact path="/" element={<ExamplePage />} />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}
