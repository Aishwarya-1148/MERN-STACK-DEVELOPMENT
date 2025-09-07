import React from "react";

function EventsInReact() {
    // Event handler function


    return (
        <div>
            {/* Regular HTML event (not used in React) */}
            {/* <button onclick="myFun()">Click</button> */}

            {/* Event in ReactJS */}
            <button className="btn btn-success" 
            onClick = {
                function handleClick() {
                alert("User Clicked on Button..!");
            }}>
                Click
            </button>
        </div>
    );
}

export default EventsInReact;