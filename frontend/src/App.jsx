import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ConfigProvider } from "antd";
import idID from "antd/locale/id_ID";
import DaftarDraftPlans from "./pages/DraftPlans/DaftarDraftPlans";
import DetailDraftPlan from "./pages/DraftPlans/DetailDraftPlan";
import "./App.css";

function App() {
  return (
    // <ConfigProvider locale={idID}>
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          marginTop: "50px",
        }}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/draft-plans" replace />} />
          <Route path="/draft-plans" element={<DaftarDraftPlans />} />
          <Route path="/draft-plans/:id" element={<DetailDraftPlan />} />
        </Routes>
      </div>
    </BrowserRouter>
    // </ConfigProvider>
  );
}

export default App;
