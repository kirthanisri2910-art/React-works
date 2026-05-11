import styles from'./Game.module.css';
import {useState} from 'react';


function Game()
{
  
    const [guess,setGuess]=useState("");
    const [result,setResult]=useState("RIGHT/WRONG");
    const [score,setScore]=useState(10)
    const [randomNumber,setRandomNumber] = useState(() => Math.floor(Math.random() * 10) + 1);
    
    const check = () => {
      if (score===0 )return;
    if (Number(guess) === randomNumber) 
     {
      setResult("RIGHT");
      setResult("YOU WON 🎉");
       
      
     }
    else
     {
      const newScore=score-1  
      setScore(newScore );
     
     
     if (newScore === 0)
         {
        setResult("GAME OVER");
      } 
      else
         {
        setResult("WRONG");
      }
      
     }
  }
  
  
    return(
        <div className={styles.container}>
          <div className={styles.card}>
            <h1 className={styles.title}>GUESS THE NUMBER FROM 1 TO 10</h1>
             <input
               type="number"
               className={styles.input}
               value={guess}
               onChange={(e) => setGuess(e.target.value)}
             />

             <button  className={styles.button} onClick={check}  disabled={score === 0 || result === "YOU WON 🎉"}>CHECK</button>

             <h2 className={styles.result}>{result}</h2>
             <p className={styles.score}>Score: {score}</p>
             <button className={`${styles.button} ${styles.retry}`}  type="button" onClick={()=> {
                 setScore(10);
                 setResult("RIGHT/WRONG"); 
                 setGuess("");
                 setRandomNumber(Math.floor(Math.random() * 10) + 1);
                 }}>retry</button><br/><br/>
              
         </div>
        </div>
    )

}
export default Game