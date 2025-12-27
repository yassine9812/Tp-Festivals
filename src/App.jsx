import { Routes, Route, Navigate } from "react-router-dom";
import Events from "./components/Events";
import EventDetails from "./components/EventDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/events" />} />
      <Route path="/events" element={<Events />} />
      <Route path="/events/:id" element={<EventDetails />} />
    </Routes>
  );
}

export default App;
