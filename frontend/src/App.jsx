import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import MyRegistrations from "./pages/MyRegistrations";
import Attendance from "./pages/Attendance";
import CreateEvent from "./pages/CreateEvent";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
              path="/student-dashboard"
              element={<StudentDashboard />}
          />

          <Route
              path="/organizer-dashboard"
              element={<OrganizerDashboard />}
          />

          <Route
              path="/admin-dashboard"
              element={<AdminDashboard />}
          />

          <Route
              path="/events"
              element={<Events />}
          />

          <Route
              path="/events/:id"
              element={<EventDetails />}
          />

          <Route
              path="/my-registrations"
              element={<MyRegistrations />}
          />

          <Route
              path="/attendance"
              element={<Attendance />}
          />

          <Route
              path="/create-event"
              element={<CreateEvent />}
          />

          <Route
              path="/profile"
              element={<Profile />}
          />

          <Route
              path="*"
              element={<NotFound />}
          />
        </Routes>
      </BrowserRouter>
  );
}

export default App;