import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById, editEvent } from "../services/api";

function UpdateEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    tickets: "",
    image: "",
  });

  // ✅ FETCH EVENT CORRECTLY
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await getEventById(id);
        setFormData(data);
        setImagePreview(data.image);
      } catch (error) {
        console.error("Failed to load event", error);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ IMAGE UPLOAD
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await editEvent(id, {
      ...formData,
      price: Number(formData.price),
      tickets: Number(formData.tickets),
    });

    navigate("/events");
  };

  return (
    <div className="container">
      <h2>Update Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Event name"
          required
        />

        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          required
        />

        <input
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          required
        />

        <input
          name="tickets"
          type="number"
          value={formData.tickets}
          onChange={handleChange}
          placeholder="Tickets"
          required
        />

        <div className="file-upload">
          <label>Event Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        {imagePreview && (
          <img className="preview" src={imagePreview} alt="Preview" />
        )}

        <button type="submit" className="btn-primary">
          Update Event
        </button>
      </form>
    </div>
  );
}

export default UpdateEvent;
