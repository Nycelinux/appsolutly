import './App.css';
import MainPart from "./Components/MainPart";
import Login from "./Components/LoginAnSignUp/Login";
import MyGroups from "./Components/MyGroups";
import SideBar from "./Components/sideBar";
import {Route, Routes} from "react-router-dom"
import LandingPage from "./Components/LandingPage";
import CreateGroups from "./Components/CreateGroups";
import ChatArea from "./Components/chatArea";
import Users from "./Components/users";
import Imprint from "./Imprint";

function App() {
  return (
    <div className="App">
        <Routes>
            <Route path="/" element={<MainPart/>}/>
            <Route path="landingpage" element={<LandingPage/>}/>
            <Route path="chat" element={<ChatArea/>}/>
            <Route path="users" element={<Users/>}/>
            <Route path="groups" element={<MyGroups/>}/>
            <Route path="createGroups" element={<CreateGroups/>}/>
            <Route path="imprint" element={<Imprint/>}/>
        </Routes>
    </div>
  );
}

export default App;
