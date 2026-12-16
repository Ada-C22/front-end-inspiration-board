import "./App.css";
import data from "./data/sampleData.json";
import { useState } from "react";
import BoardList from "./components/BoardList.jsx";
import NewBoardForm from "./components/NewBoardForm.jsx";
import CardList from "./components/CardList.jsx";
import NewCardForm from "./components/NewCardForm.jsx";
// import axios from "axios";

// const baseURL = 'https://task-list-api-4jvy.onrender.com'

// const getAllTasksAPI = () => {
//   return axios.get(`${deployedURL}/tasks`)
//   .then(response => response.data)
// }

// const convertFromAPI = taskApi => {
//   const newTask = {
//     ...taskApi,
//     isComplete : taskApi.is_complete ? taskApi.is_complete : false,
//     goalId : taskApi.goal_id ? taskApi.goal_id : null,
//     goal : taskApi.goal ? taskApi.goal : 'Not yet created'
//   };

//   delete newTask.is_complete;
//   delete newTask.goal_id;
//   return newTask;
// }

// const taskIsCompleteApi = taskId => {
//   return axios.patch(`${deployedURL}/tasks/${taskId}/mark_complete`);
// };

// const taskIsNotCompleteApi = taskId => {
//   return axios.patch(`${deployedURL}/tasks/${taskId}/mark_incomplete`);
// };

// const createTaskApi = (data) => {
//   return axios.post(`${deployedURL}/tasks`, data)
//   .then((result) => {
//     return convertFromAPI(result.data);
//   });
// };

function App() {
  //   const VITE_APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL

  // axios.get(`${VITE_APP_BACKEND_URL}/boards`, {
  // ...
  const [boardData, setBoardData] = useState(data);
  const [cardData, setCardData] = useState(data);
  // const [likeCount, setLikeCount] = useState(0);

  // const getAllTasks = () => {
  //   return getAllTasksAPI()
  //   .then(tasks => {
  //     const convertedTask = tasks.map(convertFromAPI)
  //     setTasks(convertedTask)
  //   })
  // }

  // const toggleTaskDone = (taskId) => {
  //   const targetTask = tasks.find(task => task.id === taskId)
  //   if (targetTask.isComplete) {
  //   return taskIsNotCompleteApi(taskId)
  //       .then(() => {
  //         setTasks(taskData => {
  //           return taskData.map(task => task.id === taskId ? {...task, isComplete : !task.isComplete } : task)
  //         })
  //       })
  //       }
  //   else {
  //     return taskIsCompleteApi(taskId)
  //     .then(() => {
  //       setTasks(taskData => {
  //         return taskData.map(task => task.id === taskId ? { ...task, isComplete : !task.isComplete } : task)
  //       })
  //     })
  //   }
  //     };

  // DELETE: Delete a task from the database and the screen
  const handleDeleteCard = (id) => {
    // axios
    //   .delete(`${baseURL}/cards/${id}`)
    //   .then(() => {
    setCardData((previousCards) =>
      previousCards.filter((card) => card.id !== id),
    );
    // })
    // .catch((error) => {
    //   console.error(`error deleting card ${id}`, error);
    // });
  };

  //   const handleNewTask = (data) => {
  //   createTaskApi(data)
  //     .then(newTask => {
  //       setTasks(taskData => [...taskData, newTask]);
  //     });
  // };

  // useEffect(() => {
  //   getAllTasks();
  // }, []);

  //   const toggleHeart = (senderId) => {
  //   const senders = senderData.map((sender) => {
  //     if (sender.id === senderId) {
  //       return { ...sender, liked: !sender.liked };
  //     } else {
  //       return sender;
  //     }
  //   });

  //   setSenderData(senders);
  // };

  // let numberOfLikes = 0;
  // for (const sender of senderData) {
  //   if (sender.liked === true) {
  //     numberOfLikes += 1;
  //   }
  // }
  // const handleLike = (id) => {
  //   setCards((prevCards) =>
  //     prevCards.map((card) =>
  //       card.card_id === id
  //         ? { ...card, like_count: card.like_count + 1 }
  //         : card
  //     )
  //   );
  // };

  // const handleLike = (cardId) => {
  //   // setLikeCount((prevCount) => prevCount + 1);
  //   setLikeCount((prevCount) =>
  //     prevCount.map((card) =>
  //       card.id === cardId ? { ...cardData, likeCount: cardData.likeCount + 1 } : cardData,
  //     ),
  //   );
  // };

  const handleLike = (cardId) => {
    setCardData((previousCards) =>
      previousCards.map((card) =>
        card.id === cardId
          ? { ...card, like_count: (card.like_count || 0) + 1 }
          : card,
      ),
    );
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1> Travel Destination Ideas</h1>
      </header>
      <main>
        <div>
          <NewBoardForm
            onAddBoardCallback={(newBoard) => {
              setBoardData((currentBoards) => [...currentBoards, newBoard]);
            }}
          />
        </div>
        <BoardList boards={boardData} />
        <CardList
          cards={cardData}
          handleDeleteCard={handleDeleteCard}
          handleLike={handleLike}
          // likeCount={likeCount}
        />
        <NewCardForm
          onAddCardCallback={(newCard) => {
            const imageUrl = newCard.image
      ? URL.createObjectURL(newCard.image)
      : "";
            setCardData((currentCards) => [
              ...currentCards,
              {
        id: Date.now(),
        message: newCard.message,
        cover_image: imageUrl,
        like_count: 0,
      },
            ]);
          }}
        ></NewCardForm>
      </main>
    </div>
  );
}

export default App;
