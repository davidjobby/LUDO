import React from 'react'
import '../css/Services.css'
import dice1 from '../assets/dice1.png'
import dice2 from '../assets/dice2.png'
import dice3 from '../assets/dice3.png'
import dice4 from '../assets/dice4.png'
import dice5 from '../assets/dice5.png'
import dice6 from '../assets/dice6.png'



const diceImages = [
     dice1,
     dice2,
     dice3,
     dice4,
     dice5,
     dice6
]
   

const Services = () => {

    function rollPlayer1() {
    let num1 = Math.floor(Math.random() * 6) + 1
    let num2 = Math.floor(Math.random() * 6) + 1

    document.getElementById('dice1').innerHTML = num1
    document.getElementById('dice2').innerHTML = num2
    
    document.getElementById('dice1-display').src = diceImages[num1 - 1]  
    document.getElementById('dice2-display').src = diceImages[num2 - 1]
    console.log(num1, num2)
}

   function rollPlayer2() {
    let num1 = Math.floor(Math.random() * 6) + 1
    let num2 = Math.floor(Math.random() * 6) + 1

    document.getElementById('dice2').innerHTML = num1
    document.getElementById('dice1').innerHTML = num2
    
    document.getElementById('dice1-display').src = diceImages[num2 - 1]
    document.getElementById('dice2-display').src = diceImages[num1 - 1]
    console.log(num1, num2)
}

    return (
        <>
            <h1>Ludo Dice Roller</h1>

            <div className="dice-container">

                <div>
                    <p>First Dice: <span id="dice1">1</span></p>

                    <div className="dice">
                    <img id="dice1-display" src={dice1} alt="Dice" />

                    </div>

                    <button onClick={rollPlayer1}>
                        Roll Dice for Player 1
                    </button>
                </div>


                <div>
                    <p>Second Dice: <span id="dice2">1</span></p>

                    <div className="dice">
                        <img id="dice2-display" src={dice1} alt="Dice" />
                    </div>

                    <button onClick={rollPlayer2}>
                        Roll Dice for Player 2
                    </button>
                </div>

            </div>
        </>
    )
}

export default Services