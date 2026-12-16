import { useState } from "react";
import PropTypes from "prop-types";
import "./NewCardForm.css";

const kNewCardForm = {
  message: "",
};

const NewCardForm = ({ onAddCardCallback }) => {
  const [newCard, setNewCard] = useState(kNewCardForm);
  const [preview, setPreview] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  // const [imageFile, setImageFile] = useState(null)

  const handleImageChange = (event) => {
    const selectedImage = event.target.files[0];

    if (selectedImage) {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
      setPreview(URL.createObjectURL(selectedImage));
      // setImageFile(selectedImage);
    } else {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
      setPreview("");
      // setImageFile(null);
    }
  };

  const handleChange = (e) => {
    const fieldName = e.target.name;
    const value = e.target.value;

    if (errorMessage) {
      setErrorMessage("");
    }

    setNewCard((oldData) => ({
      ...oldData,
      [fieldName]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = newCard.message.trim();
    if (!trimmedMessage) {
      setErrorMessage("Please enter a valid message");
      return;
    }

    onAddCardCallback({
      message: trimmedMessage,
      // image: imageFile
    });

    setNewCard(kNewCardForm);
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview("");
    // setImageFile(null)

    setErrorMessage("");

    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="new-card__form">
      <section>
        <h2>Create a new Card</h2>

        <div className="new-card__fields">
          <label htmlFor="new-card__message">Message</label>

          <input
            name="message"
            id="new-card__message"
            value={newCard.message}
            onChange={handleChange}
            maxLength={40}
          />

          <label htmlFor="imageUpload">Upload Image</label>

          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          {preview && (
            <div>
              <img
                src={preview}
                alt="Selected travel destination"
                width="200"
              />
            </div>
          )}
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <button className="button new-card__submit" type="submit">
            Add Card
          </button>
        </div>
      </section>
    </form>
  );
};

NewCardForm.propTypes = {
  onAddCardCallback: PropTypes.func.isRequired,
};

export default NewCardForm;
