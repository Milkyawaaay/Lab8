import { useState, useEffect } from "react";

function ProgressBar({ speed }) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (value >= 100) return;

        const timer = setInterval(() => {
            setValue(v => Math.min(v + 1, 100));
        }, speed);

        return () => clearInterval(timer);
    }, [value, speed]);

    function reset() {
        setValue(0);
    }

    return (
        <div className="progress-container">
            <h3>Загрузка</h3>

            <div className="progress-background">
                <div
                    className="progress-fill"
                    style={{ width: value + "%" }}
                ></div>
            </div>

            <p>{value}%</p>

            {value === 100 && (
                <>
                    <p>Готово!</p>
                    <button onClick={reset}>Заново</button>
                </>
            )}
        </div>
    );
}

export default ProgressBar;