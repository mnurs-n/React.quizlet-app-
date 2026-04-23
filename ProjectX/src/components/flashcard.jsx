import {useState} from 'react';
import '../styles/card.css';

const Flashcard = (props) => {
    const {
        word,
        definition,
    } = props; // Принимает значения от родителя по props

     const [isFlipped, setIsFlipped] = useState(false); // обьявляем state-переменную
   
   return(
    <div className="card" onClick={()=>{console.log("clicked"); setIsFlipped(!isFlipped)}}>
        <div className={`card-inner ${isFlipped ? "flipped" : ""}`}>

            <div className="card-face card-front">
                <h1>{word}</h1>
            </div>

            <div className="card-face card-back">
                <h1>{definition}</h1>
            </div>

        </div>
    </div>
   );
   };
   
export default Flashcard