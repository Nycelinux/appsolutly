import React from "react";
import "./MyGroups.css";
import logo from "../assets/images/chat.png"
import SearchIcon from "../assets/images/search.svg";
import {useSelector} from  "react-redux";
import {motion,AnimatePresence} from "framer-motion";
function MyGroups(){
    const lightTheme=useSelector((state)=>state.themeKey);
    return(
        <AnimatePresence>
            <motion.div initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0}} transition={{ease:"anticipate",duration:0.5}} className="myGroups">
                <div className={"myGroupsHeader"+ (lightTheme? "" : " dark")}>
                    <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                    <p className="myGroupsTitle">users online</p>
                </div>

                <div className={"myGroupsSearchBar"+ (lightTheme? "" : " dark")}>
                    <div className="myGroupsSearchIcon">
                        <img src={SearchIcon} alt="Search"/>
                    </div>
                    <div className="myGroupsInputSearch">
                        <input placeholder="search"/>
                    </div>
                </div>

                <div className={"myGroupsConversations"+ (lightTheme? "" : " dark")}>
                    <motion.div whileHover={{scale:1.05}} className="listItem">
                        <p className="conversationIcon">T</p>
                        <p className="conversationTitle">Test Groups</p>
                    </motion.div>
                    <motion.div whileHover={{scale:1.05}} className="listItem">
                        <p className="conversationIcon">T</p>
                        <p className="conversationTitle">Test Groups</p>
                    </motion.div>
                    <motion.div whileHover={{scale:1.05}} className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </motion.div>
                    <motion.div whileHover={{scale:1.05}} className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </motion.div>
                    <motion.div whileHover={{scale:1.05}} className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </motion.div>

                </div>

            </motion.div>
        </AnimatePresence>

    );
}

export default MyGroups;