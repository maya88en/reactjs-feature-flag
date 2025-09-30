import './App.css';
import FeatureFlags from "../src/Feature-Flag-index";
import FeatureFlagGlobalState from "./context/index";


function App() {
  return (
    <div className="App">
      
      <FeatureFlagGlobalState>
        <FeatureFlags />
      </FeatureFlagGlobalState> 
      
    </div>
  );
}

export default App;
