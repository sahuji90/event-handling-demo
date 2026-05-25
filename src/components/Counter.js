import React, {useState} from "react";
import CounterButton from "./CounterButton";

function Counter(){
    //state to store our current counter
    const [count,setCount] = useState(0);

    //event handler to increase the count
    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1);
    };
    //event handler to decrease the count
    const handleDecrement = () => {
        setCount(prevCount => prevCount -1);
    };
    const handleReset = ()=> {
        setCount(0);
    };
    //method 1: function that accepts different amounts
    const handleChangeBy = (amount) => {
        setCount(prevCount => prevCount+amount);
    };

    //method 2: higher order function approach
    const createChangeHandler = (amount)=> {
        return ()=> {
            setCount(prevCount => prevCount+amount);
        };
    };
    return(
        <div style={{textAlign:'center',padding:'20px'}}>
            <h2>Interactive Counter</h2>
            <div style={{fontSize:'2rem', margin:'20px'}}>
                Count:{count}
            </div>
            <div>
                {/* <button onClick={handleIncrement}>+ Increment</button>
                <button onClick={handleDecrement}>- Decrement</button>
                <button onClick={handleReset}>Reset</button> */}
                {/* <CounterButton onButtonClick={handleIncrement} color="green">+ Increment</CounterButton>
                <CounterButton onButtonClick={handleDecrement} color="red">- Decrement</CounterButton>
                <CounterButton onButtonClick={handleReset} color="grey">Reset</CounterButton>
                <CounterButton onButtonClick={()=> setCount(100)} color="purple">Set to 100</CounterButton>
                <CounterButton onButtonClick={()=> setCount(prevCount=> prevCount*2)} color="yellow">Double</CounterButton> */}

                <CounterButton onButtonClick={()=> handleChangeBy(1)} color="green">+ Increment</CounterButton>
                <CounterButton onButtonClick={()=> handleChangeBy(-1)} color="red">- Decrement</CounterButton>
                <CounterButton onButtonClick={handleReset} color="grey">Reset</CounterButton>
                <CounterButton onButtonClick={()=> setCount(100)} color="purple">Set to 100</CounterButton>
                <CounterButton onButtonClick={()=> setCount(prevCount=> prevCount*2)} color="yellow">Double</CounterButton>

                <CounterButton onButtonClick={createChangeHandler(25)} color="pink">+25</CounterButton>    
            </div>
        </div>
    )
}
export default Counter;

//passing function as props\