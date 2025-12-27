import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../services/api";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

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

  return (
    <div>
      <h2>{event.name}</h2>
      <img src={event.image} alt={event.name} />
      <p>{event.description}</p>
      <p>Price: {event.price}$</p>
      <p>Tickets: {event.tickets}</p>
    </div>
  );
}

export default EventDetails;
