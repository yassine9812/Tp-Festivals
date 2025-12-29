import { Link } from "react-router-dom";

function NavigationBar() {
  return (
    <nav>
      <Link to="/events">Events</Link> |{" "}
      <Link to="/events/add">Add New Event</Link>
    </nav>
  );
}

export default NavigationBar;
