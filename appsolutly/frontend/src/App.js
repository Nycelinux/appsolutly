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
import {useDispatch, useSelector} from "react-redux";
import Home from "./Components/Home";
import NewLogin from "./Components/newLogin";

function App() {
    const dispatch = useDispatch();
    const lightTheme = useSelector((state) => state.themeKey);
  return (
    <div className={"App" + (lightTheme ? "" : "-dark")}>
        <Routes>
            <Route path="/" element={<NewLogin/>}/>
            <Route path="app" element={<MainPart/>}>
                <Route path="home" element={<Home/>}></Route>
                <Route path="chat/:id" element={<ChatArea/>}></Route>
                <Route path="users" element={<Users/>}></Route>
                <Route path="groups" element={<MyGroups/>}></Route>
                <Route path="createGroups" element={<CreateGroups/>}></Route>
                <Route path="imprint" element={<Imprint/>}></Route>
            </Route>
        </Routes>
    </div>
  );
}

export default App;
