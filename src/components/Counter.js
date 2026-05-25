import React, {useState} from "react";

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

    return(
        <div style={{textAlign:'center',padding:'20px'}}>
            <h2>Interactive Counter</h2>
            <div style={{fontSize:'2rem', margin:'20px'}}>
                Count:{count}
            </div>
            <div>
                <button onClick={handleIncrement}>+ Increment</button>
                <button onClick={handleDecrement}>- Decrement</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}
export default Counter;