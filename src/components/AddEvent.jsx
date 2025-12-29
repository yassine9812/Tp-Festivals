import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEvent } from "../services/api";

function AddEvent() {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    tickets: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 HANDLE IMAGE UPLOAD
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
    await addEvent({
      ...formData,
      price: Number(formData.price),
      tickets: Number(formData.tickets),
    });
    navigate("/events");
  };

  return (
    <div className="container">
      <h2>Add Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Event name"
          onChange={handleChange}
          required
        />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          onChange={handleChange}
          required
        />

        <input
          name="tickets"
          type="number"
          placeholder="Tickets"
          onChange={handleChange}
          required
        />

        {/* IMAGE UPLOAD */}
        <div className="file-upload">
          <label>Event Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        {imagePreview && (
          <img className="preview" src={imagePreview} alt="Preview" />
        )}

        <button className="btn-primary" type="submit">
          Add Event
        </button>
      </form>
    </div>
  );
}

export default AddEvent;
