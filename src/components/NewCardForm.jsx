// import { useState } from "react";
// import PropTypes from "prop-types";
// import "./NewCardForm.css";

// const kNewCardForm = {
//   message: "",
// };

// const NewCardForm = ({ onAddCardCallback }) => {
//   const [newCard, setNewCard] = useState(kNewCardForm);
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState("");

//   const handleImageChange = (event) => {
//     const selectedImage = event.target.files[0];

//     if (selectedImage) {
//       setImage(selectedImage);

//       setPreview(URL.createObjectURL(selectedImage));
//     }
//   };

//   const handleChange = (e) => {
//     const fieldName = e.target.name;
//     const value = e.target.value;
//     setNewCard((oldData) => ({ ...oldData, [fieldName]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!newCard.message) {
//       return;
//     }

//     if (image) {
//       newCard.append("image", image);
//     }

//     setNewCard(kNewCardForm);

//     onAddCardCallback({
//       ...newCard,
//     });
//   };

//   return (
//     <form onSubmit={handleSubmit} className="new-card__form">
//       <section>
//         <h2>Create a new Card</h2>
//         <div className="new-card__fields">
//           <label htmlFor="new-card__message">Message</label>
//           <input
//             name="message"
//             id="new-card__message"
//             value={newCard.message}
//             onChange={handleChange}
//           />

//           <label htmlFor="imageUpload">Upload Image</label>

//           <input
//             id="imageUpload"
//             type="file"
//             accept="image/*"
//             onChange={handleImageChange}
//           />

//           {preview && (
//             <div>
//               <img
//                 src={preview}
//                 alt="Selected travel destination"
//                 width="200"
//               />
//             </div>
//           )}
//           <button className="button new-card__submit" type="submit">
//             Add Card
//           </button>
//         </div>
//       </section>
//     </form>
//   );
// };

// NewCardForm.propTypes = {
//   onAddCardCallback: PropTypes.func.isRequired,
// };

// export default NewCardForm;

import { useState } from "react";
import PropTypes from "prop-types";
import "./NewCardForm.css";

const kNewCardForm = {
  message: "",
};

const NewCardForm = ({ onAddCardCallback }) => {
  const [newCard, setNewCard] = useState(kNewCardForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const handleImageChange = (event) => {
    const selectedImage = event.target.files[0];

    if (selectedImage) {
      setImage(selectedImage);
      const imagePreviewURL = URL.createObjectURL(selectedImage);
    setPreview(imagePreviewURL);
      // setPreview(URL.createObjectURL(selectedImage));
    }
  };

  const handleChange = (e) => {
    const fieldName = e.target.name;
    const value = e.target.value;

    setNewCard((oldData) => ({
      ...oldData,
      [fieldName]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newCard.message.trim()) {
      return;
    }

    // Pass message and image to parent component
    onAddCardCallback({
      id: Date.now(),
      ...newCard,
      image: image,
    });

    // Reset form
    setNewCard(kNewCardForm);
    setImage(null);
    setPreview("");

    // Reset file input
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
