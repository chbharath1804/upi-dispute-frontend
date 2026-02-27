import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import RaiseDispute from "./pages/RaiseDispute";
import CheckStatus from "./pages/CheckStatus";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>

      {/* 🔥 CLEAN NAVBAR */}
      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow-md">

  <h1 className="text-xl font-bold tracking-wide">
    💳 UPI Dispute System
  </h1>

 <div className="flex gap-4 text-base font-medium">

  <Link
    to="/"
    className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Raise Dispute
  </Link>

  <Link
    to="/status"
    className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Check Status
  </Link>

  <Link
    to="/admin"
    className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Admin
  </Link>

</div>

</nav> 

      {/* Pages */}
      <Routes>
        <Route path="/" element={<RaiseDispute />} />
        <Route path="/status" element={<CheckStatus />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;