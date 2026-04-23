import { useState } from "react";
import Flashcard from "./flashcard";
import '../styles/container.css';

const flashcards = [
   {
      word: "acrimony",
      definition: "(n.) bitterness or harshness in speech, behavior, or disposition; open hostility.",
   },
   {
      word: "benevolent",
      definition: "(adj.) kind, generous, and caring about other people.",
   },
   {
      word: "concise",
      definition: "(adj.) giving a lot of information clearly and in a few words.",
   },
];


const Container = () => {
   // Переменная состояния для определенния текущей карточки
   const [currentCardIndex, setCurrentCardIndex] = useState(0); 
   const currentCard = flashcards[currentCardIndex];
   // Функция показа следущей карточки
   const showNextCard = () => {
      setCurrentCardIndex((index) => (index + 1) % flashcards.length);
   };
   // Фунция возврата разметки
   return(
      <div className="container">
         <Flashcard
            key={currentCard.word}
            word={currentCard.word}
            definition={currentCard.definition}
         />
         <button className="next-button" onClick={showNextCard}>
            next
         </button>
      </div>
   )
}
export default Container
