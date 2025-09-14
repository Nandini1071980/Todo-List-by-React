import { useState } from "react";

export default function LotteryGame(){
    let [numSum , setnumSum] = useState(0);
    setnumSum()
    let Random3DigitNum =()=>{
        console.log(Math.floor(Math.random() * 900) + 100);
    };
    return(

       <div>
         <h3>Lottery Game</h3>
         <button onClick={Random3DigitNum}>Generate lottery Ticket</button>
       </div>
    )
};