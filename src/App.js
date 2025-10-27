import './App.css';
import GuessNumberGame from "./GuessNumberGame";
import Motion3DWrapper from "./Motion3DWrapper";
import packageJson from '../package.json';

function App() {

    return (
        <div>
            <Motion3DWrapper>
                <GuessNumberGame/>
                <div className={"version"}>Version {packageJson.version}</div>
            </Motion3DWrapper>
        </div>
    )
}

export default App;
