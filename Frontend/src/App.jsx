import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuditTrail from "./Components/AuditTrail"
import Dashboard from "./Components/Dashboard"
import Documents from "./Components/Documents"
import Sidebar from "./Components/Sidebar"
import Home from "./Components/Home";


// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Protected Routes */}
//         <Route
//           path="/dashboard"
//           element={
//             <PrivateRoute>
//               <Dashboard />
//             </PrivateRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

const App = () => {
  return (
    <div className="flex">
      <Home/>
    </div>
  )
}

export default App