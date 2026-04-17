import React, { useEffect, useRef, useState } from "react";
import "../components/style/pages/animationcursor.css";

function Cursoranimation() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const smallCircleRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
        let smallX = mousePos.x;
        let smallY = mousePos.y;

        const follow = () => {
            smallX += (mousePos.x - smallX) * 0.2;
            smallY += (mousePos.y - smallY) * 0.2;

            if (smallCircleRef.current) {
                smallCircleRef.current.style.left = `${smallX - 25}px`; // half of large circle size
                smallCircleRef.current.style.top = `${smallY - 25}px`;
            }

            requestAnimationFrame(follow);
        };

        follow();
    }, [mousePos]);

    return (
        <>
            <div
                className="largecircle"
                style={{
                    left: `${mousePos.x}px`,
                    top: `${mousePos.y}px`,
                }}
            >
                <div ref={smallCircleRef} className="smallcircle"></div>
            </div>
        </>
    );
}

export default Cursoranimation;
