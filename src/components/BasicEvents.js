import React from 'react';

function BasicEvents(){
    const handleClick = ()=> {
        alert('Button was clicked!');
    };
    const handleMouseEnter = ()=> {
        console.log('Mouse entered the button');
    };
    const handleMouseLeft = () => {
        console.log('Mouse left the button');
    };
    const handleInputChange = (event) => {
       console.log('input value : ',event.target.value); 
    }
    return (
        <div>

            <h2>Multiple Events handling</h2>
            <button onClick={handleClick}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeft}>Click Me!</button>
            <br></br>
            <input type='text'
                    onChange={handleInputChange}
                    placeholder='Type something and watch the console...'/>
        </div>
    )
}


export default BasicEvents;