import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats, dummyUserData } from "../assets/assets.js";

const AppContext = createContext();

export const AppContextProvider = ({children})=>{
    const navigate = useNavigate();
    const [user, setUser] = useState();
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    const fetchUser = async()=>{
        setUser(dummyUserData);
    }

    const fetchUsersChats = async()=>{
        setChats(dummyChats);
        setSelectedChat(dummyChats[0]);
    }

    useEffect(()=>{
        if(theme === 'dark'){
            document.documentElement.classList.add('dark');
        }else{
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme)
    },[theme])

    useEffect(()=>{
        if(user && chats.length === 0){
            fetchUsersChats()
        }else if(!user){
            setChats([]);
            setSelectedChat(null);
        }
    }, [user]);

    useEffect(()=>{
        if(!user){
            fetchUser()
        }
    },[]);

    const value = {
        navigate, user, setUser, fetchUser, chats, setChats,
        selectedChat, setSelectedChat, theme, setTheme
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export const useAppContext = ()=> useContext(AppContext);