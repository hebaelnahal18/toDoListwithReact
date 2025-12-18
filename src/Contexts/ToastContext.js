import { createContext ,useState} from "react";
import TodoList from "../components/TodoList";
import MySnackBar from '../components/MySnackBar';
import * as React from 'react';

 export const ToastContext=createContext({});
export const ToastProvider=({children})=>{
    const [open, setOpen] = React.useState(false);
    const [message, setMessage] = React.useState("");
       function showHideToast(message){
    setOpen(true)
    setMessage(message);
    setTimeout(()=>{
      setOpen(false)
    },2000);
   }
    return (
 <ToastContext.Provider value={{showHideToast}}>
 <MySnackBar open={open} message={message}/>
     {children}
 </ToastContext.Provider>
)
}

