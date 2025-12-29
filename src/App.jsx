import { Routes, Route, Navigate } from "react-router-dom";
import Events from "./components/Events";
import EventDetails from "./components/EventDetails";
import AddEvent from "./components/AddEvent";
import NavigationBar from "./components/NavigationBar";
import UpdateEvent from "./components/UpdateEvent";

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Navigate to="/events" />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/add" element={<AddEvent />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/events/update/:id" element={<UpdateEvent />} />
      </Routes>
    </>
  );
}

export default App;

//json-server --watch db.json --port 3001
