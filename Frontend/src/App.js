import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import InnovationFormReview from "./Pages/InnovationReview/InnovationFormReview";
import DashBoard from "./Pages/Dashboard/DashBoard";
import InnovationTable from "./Pages/InnovationReviewTable/InnovationTable";
import InnovationFormNew from "./Pages/InnovationForm/InnovationFormNew";
import Login from "./Pages/Login/Login";
import ThankYou from "./Pages/ThankyouPage/ThankYou";
import { ToastContainer } from "react-toastify";
import { Toaster } from "react-hot-toast";
import 'react-toastify/dist/ReactToastify.css';
import InnovationLayout from "./Pages/InnovationLayout/InnovationLayout";
import { getUserFromCookie } from "./utils/cookies";
import MonthlyBarChart from "./components/chart";

function ProtectedRoute({ children }) {
  const user = getUserFromCookie("user"); // replace with your cookie name
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <div>
      <Toaster position="top-center" reverseOrder={false} />
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* <Route path="/innovationForm" element={<InnovationFormNew />} /> */}
          <Route path="/innovationForm" element={<ProtectedRoute><InnovationLayout /></ProtectedRoute>} />
          {/* <Route path="/thankYou" element={<ThankYou />} />
          <Route path="/innovationTable" element={<InnovationTable />} />
          <Route path="/innovationReview" element={<InnovationFormReview />} />
          <Route path="/dashboard" element={<DashBoard />} /> */}
          <Route path="/chart" element ={<MonthlyBarChart />}/>
        </Routes>
        </Router>
    </div>
  );
}

export default App;
