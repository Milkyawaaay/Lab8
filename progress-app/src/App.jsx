import ProgressBar from "./ProgressBar";
import "./App.css";

function App() {
    return (
        <div className="app">
            <h1>Лабораторная работа №8</h1>
            <h2>Полосы прогресса</h2>

            <ProgressBar speed={100} />
            <ProgressBar speed={300} />
        </div>
    );
}

export default App;