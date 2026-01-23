import { useState, useEffect } from "react";
const Clock = () => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            backgroundColor: "rgba(0,0,0,0.7)",
            color: "White",
            padding: "10px 15px",
            borderRadius: "8px",
            fontFamily: "monospace",
            fontSize: "18px",
            zlndex: 9999,
            boxShadow: "0 2px 5px rgba(o,o,o,o.3)",
        }}>
            {time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            })}
        </div>
    );
};

export default Clock;
