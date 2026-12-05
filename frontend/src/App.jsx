import { Route, Routes, useLocation } from "react-router-dom";
import CollegeBar from "./components/layout/CollegeBar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ToastContainer from "./components/common/ToastContainer";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import { useAlerts } from "./hooks/useAlerts";

function AlertWatcher() {
  useAlerts();
  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-bg text-fg">
      <CollegeBar />
      <Navbar />
      <AlertWatcher />
      <ToastContainer />
      <main className="w-full flex-1 px-3 py-3 sm:px-5 lg:px-8 2xl:px-12">
        <div key={pathname} className="page-slide">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}