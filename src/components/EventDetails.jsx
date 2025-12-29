import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../services/api";
import { useNavigate } from "react-router-dom";
import { deleteEvent } from "../services/api";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await getEventById(id);
        setEvent(data);
        // eslint-disable-next-line no-unused-vars
      } catch (error) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) return <p>Loading event...</p>;

  if (notFound) return <p>Event does not exist</p>;

  const handleDelete = async () => {
    await deleteEvent(event.id);
    navigate("/events");
  };

  return (
    <div className="container">
      <h2>{event.name}</h2>
      <img src={event.image} alt={event.name} />
      <p>{event.description}</p>
      <p>Price: {event.price}$</p>
      <p>Tickets: {event.nbTickets}</p>
      <button
        className="btn-secondary"
        onClick={() => navigate(`/events/update/${event.id}`)}
      >
        Update
      </button>
      <button className="btn-danger" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}

export default EventDetails;
