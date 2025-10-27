import React, { useState, useEffect } from "react";

function Motion3DWrapper({ children }) {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { innerWidth, innerHeight } = window;
            const x = (e.clientX - innerWidth / 2) / innerWidth * 20;
            const y = (e.clientY - innerHeight / 2) / innerHeight * 20;
            setRotateX(y);
            setRotateY(-x);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div
            className="motion-3d-wrapper"
            style={{
                perspective: "1000px",
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                transition: "transform 2s ease-out", // più fluido
            }}
        >
            {children}
        </div>
    );
}

export default Motion3DWrapper;