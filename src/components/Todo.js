import CardContent from '@mui/material/CardContent';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useContext ,useState,useReducer} from 'react';
import { ToastContext } from '../Contexts/ToastContext.js';
import * as React from 'react';
import todosReducer from '../Reducers/todosReducers.js'
import { TodosContext } from '../Contexts/todosContext.js';
import { type } from '@testing-library/user-event/dist/type/index.js';
export default function Todo({todo,showDelete,showUpdate}){
  const { todos, dispatch } = useContext(TodosContext);
  const {showHideToast}=useContext(ToastContext);

  function handelCheckClick(){
     dispatch({type:'toggleCompleted',payload:todo})
    showHideToast("تم تعديل حالة المهمة بنجاح ")

  }

  function handelUpdateClick(){
    showUpdate(todo);
  }

  function handelDeleteClick(){
    showDelete(todo);

  }
    return(
    <>

    <Card className='toDoCard' sx={{ minWidth: 275 ,backgroundColor:"#283593",color:"white",marginTop:5}} style={{}}>
      <CardContent>
      <Grid container spacing={2}>
        <Grid size={8} >
         <Typography variant="h5" sx={{textAlign:"right", textDecoration:todo.isComplete?'line-through':"none"}} >{todo.title}</Typography>
          <Typography variant="h6" sx={{textAlign:"right"}}>{todo.details}</Typography>
        </Grid>
        <Grid   size={4}
  sx={{
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
  }}
  >
            <IconButton onClick={()=>{
              handelCheckClick();
            }}className='iconButton' 
            style={{color:todo.isComplete?"white":"#8bc34a",
            backgroundColor:todo.isComplete?"#8bc34a":"white",
            border:"solid #8bc34a 3px"}}>
                <CheckIcon/>
                    </IconButton>
                <IconButton className='iconButton' onClick={handelUpdateClick}
                style={{color:"#8bc34a"
                ,backgroundColor:"white",
                border:"solid #8bc34a 3px"}}>
                <EditIcon/>
                </IconButton>
                <IconButton  
                className='iconButton' onClick={handelDeleteClick}
                style={{color:"#b23c17",backgroundColor:"white",border:"solid #b23c17 3px"}}>
                <DeleteIcon/>
                </IconButton>
</Grid>
      </Grid>
        </CardContent>
    </Card>
    </>
    );
}