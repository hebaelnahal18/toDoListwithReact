import logo from './logo.svg';
import './App.css';
import TodoList from './components/TodoList';
import { createTheme ,ThemeProvider} from "@mui/material/styles";
import {useState} from 'react';
import { v4 as uuidv4 } from "uuid";
import * as React from 'react';
import {ToastProvider} from './Contexts/ToastContext.js';
import TodosProvider from './Contexts/todosContext.js'
const theme = createTheme({
  typography: {
    fontFamily: ["fonts"] ,
      // ← your custom font here
  },
  palette:{
    primary:{
      main:'#dd2c00'
    }
  }
});
const initialTodos=[
    {
      id:uuidv4(),
      title:"قراءة كتاب ",
      details:"sdfghjkl;';lkjuhyg",
      isComplete:false
    },
      {
      id:uuidv4(),
      title:"كتابة الواجبات ",
      details:"sdfghjkl;';lkjuhyg",
      isComplete:false
    },  
    {
      id:uuidv4(),
      title:"كورس رياكت ",
      details:"sdfghjkl;';lkjuhyg",
      isComplete:false
    }
  ]

function App() {
 const [todos,setTodos]=useState(initialTodos);

  return (
    <TodosProvider>
    <ThemeProvider theme={theme}>
      <ToastProvider >   
    <div className="App" style={{display:"flex" ,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#191b1f",
    height:'100vh',
    direction:"rtl",
    fontFamily:"fonts",
    }}>
         <TodoList/>
    </div>
    </ToastProvider>
    </ThemeProvider>
    </TodosProvider>
  );
}

export default App;
