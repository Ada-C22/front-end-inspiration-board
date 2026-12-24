import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_URL;

const presignedLambdaUrl = import.meta.env.VITE_PRESIGNED_URL;

export const getAllBoardsApi = () => {
  return axios.get(`${baseURL}/boards`).then((response) => response.data);
};

export const createBoardApi = (data) => {
  return axios
    .post(`${baseURL}/boards`, data)
    .then((response) => response.data);
};

export const getSelectedBoardApi = (boardId) => {
  return axios
    .get(`${baseURL}/boards/${boardId}`)
    .then((response) => response.data);
};

export const getSelectedBoardCardsApi = (boardId) => {
  return axios
    .get(`${baseURL}/boards/${boardId}/cards`)
    .then((response) => response.data);
};

export const createCardApi = async (boardId, data) => {
  let imageUrl = null;
  if (data.image) {
    const presignResponse = await axios.get(presignedLambdaUrl, {
      params: { key: data.image.name },
    });

    const uploadUrl = presignResponse.data.presigned_url;

    await axios.put(uploadUrl, data.image, {
      headers: { "Content-Type": "image/jpeg" },
    });

    imageUrl = uploadUrl.split("?")[0];
  }
  
  const response = await axios.post(`${baseURL}/boards/${boardId}/cards`, {
    message: data.message,
    image_url: imageUrl,
  });
  return response.data;
};

export const likeCardApi = (cardId) => {
  return axios
    .patch(`${baseURL}/cards/${cardId}/like`)
    .then((response) => response.data);
};

export const deleteBoardApi = (boardId) => {
  return axios.delete(`${baseURL}/boards/${boardId}`);
};

export const deleteCardApi = (cardId) => {
  return axios.delete(`${baseURL}/cards/${cardId}`);
};
