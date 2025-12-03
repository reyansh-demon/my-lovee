import { Routes, Route } from "react-router-dom";
import Welcome from "./components/welcome/Welcome";
import WelContonie from "./components/welcome/WelContonie";
import "./App.css";
import Msg from "./components/msg/Msg";
import Video from "./components/VideoSection/Video";
import LastThings from "./components/Lastthings/LastThings";
import HerAns from "./components/heranswer/HerAns";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/continue" element={<WelContonie />} />
      <Route path="/msg" element={<Msg />} />
      <Route path="/video" element={<Video />} />
      <Route path="/lastthings" element={<LastThings />} />
      <Route path="/her-answer" element={<HerAns />} />
    </Routes>
  );
}

export default App;
