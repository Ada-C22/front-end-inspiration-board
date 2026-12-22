import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import "./NewCardForm.css";

const kNewCardForm = {
  message: "",
};

const NewCardForm = ({ onAddCardCallback }) => {
  const [newCard, setNewCard] = useState(kNewCardForm);
  const [preview, setPreview] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleImageChange = (event) => {
    const selectedImage = event.target.files[0];

    if (selectedImage) {
      setImageFile(selectedImage);
      setPreview(URL.createObjectURL(selectedImage));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > 40) {
      setErrorMessage("Message has to be 40 characters or less");
    } else {
      setErrorMessage("");
    }
    setNewCard((oldData) => ({
      ...oldData,
      [name]: value,
    }));
  };

  const handleRemoveImage = () => {
    setPreview("");
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = newCard.message.trim();

    if (!trimmedMessage) {
      setErrorMessage("Please enter a travel destination or message.");
      return;
    } else if (trimmedMessage.length > 40) {
      setErrorMessage("Message has to be 40 characters or less.");
      return;
    }

    onAddCardCallback({
      message: trimmedMessage,
      image: imageFile,
    });

    setNewCard(kNewCardForm);
    setPreview("");
    setImageFile(null);
    setErrorMessage("");

    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="new-card-form">
      <h2 className="new-card-form-title">✨ Add Travel Inspiration</h2>

      <div className="new-card-form-row">
        <input
          className="new-card-input"
          name="message"
          id="new-card-message"
          placeholder="Where would you love to travel?"
          value={newCard.message}
          onChange={handleChange}
        />

        <button className="new-card-submit" type="submit">
          + Add Card
        </button>
      </div>

      <p className="new-card-counter">{newCard.message.length}/40 characters</p>

      <div className="image-upload-section">
        <label htmlFor="imageUpload" className="upload-button">
          📷 Choose Travel Image (jpeg, jpg only)
        </label>

        <input
          id="imageUpload"
          className="card-file-input"
          type="file"
          accept="image/jpeg, image/jpg"
          ref={fileInputRef}
          onChange={handleImageChange}
        />

        {preview && (
          <div className="image-preview-container">
            <img
              src={preview}
              alt="Selected travel destination"
              className="image-preview"
            />

            <button
              type="button"
              className="card-delete-button"
              onClick={handleRemoveImage}
            >
              Remove Image
            </button>
          </div>
        )}
      </div>

      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </form>
  );
};

NewCardForm.propTypes = {
  onAddCardCallback: PropTypes.func.isRequired,
};

export default NewCardForm;
