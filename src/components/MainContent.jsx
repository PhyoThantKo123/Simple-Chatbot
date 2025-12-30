import { useEffect, useState, useRef } from "react";
import { ChatBox } from "./ChatBox"
import { UserTextBoxList } from "./UserTextBoxList";

export function MainContent() {

    const [getChats,setChats] = useState([]);

    const addChat = (text) => {
        addNewChat(text,"user");
        const response = window.Chatbot.getResponse(text);
        addNewChat(response,"robot");
    } 

    function addNewChat(text,sender) {
        setChats(prevChats => [
            ...prevChats,
            {
                id: prevChats.length > 0 ? +prevChats[prevChats.length - 1].id + 1 : 1,
                msg: text,
                sender: sender
            }
        ]);
    }

    const chatboxContainer = useRef(null);

    useEffect(() => {
        if (!chatboxContainer.current) return;
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth",
        });
    }, [getChats]);



    return (
        <div ref={chatboxContainer}>
            <ChatBox onAdd={addChat}/>
            <UserTextBoxList  getChatboxs={getChats}/>
        </div>
    )
}
