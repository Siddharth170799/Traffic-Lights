import { useState, useEffect, useRef } from "react";


const TrafficLight = () => {

    const [redState, setRedState] = useState(true)
    const [yellowState, setYellowState] = useState(false)
    const [greenState, setGreenState] = useState(false)

    const handleLighting = () => {
        if (redState) {
            setTimeout(() => {
                setRedState(false)
                setYellowState(true)
                handleLightingYellow()
            }, 3000)
        }


    }

    const handleLightingYellow = () => {
        setTimeout(() => {
            setYellowState(false)
            setGreenState(true)
            handleLightingGreen()
        }, 1000)
    }

    const handleLightingGreen = () => {
        setTimeout(() => {
            setGreenState(false)
            setRedState(true)
            handleLighting()
        }, 2000)
    }

    useEffect(() => {
        handleLighting()
    }, [])

    return (
        <div>
            <h2 data-testid="title">Traffic Lights</h2>
            <div
                className="traffic-light"
                id="traffic-light"
                data-testid="traffic-light"
            >
                <div
                    id="red-light"
                    data-testid="red-light"
                    className={`circle ${redState ? "red-on" : ""}`}
                ></div>
                <div
                    id="yellow-light"
                    data-testid="yellow-light"
                    className={`circle ${yellowState ? "yellow-on" : ""}`}
                ></div>
                <div
                    id="green-light"
                    data-testid="green-light"
                    className={`circle ${greenState ? "green-on" : ""}`}
                ></div>
            </div>
        </div>
    );
};

export default TrafficLight;
