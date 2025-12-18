import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Todo from './Todo.js';
import { useState, useEffect, useContext, useMemo } from 'react';
import { ToastContext } from '../Contexts/ToastContext.js';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import {TodosContext} from '../Contexts/todosContext.js'

export default function TodoList() {
const {todos,dispatch}=useContext(TodosContext);
const {showHideToast}=useContext(ToastContext);
const [titleInput, setTitleInput] = useState("");
const [displayedTodosType, setDisplayedTodosType] = useState('all');
const [showDeleteDialog, setShowDeleteDialog] = useState(false);
const [dialogTodo, setDialogTodo] = useState(null);
const [showUpdateDialog, setShowUpdateDialog] = useState(false);
const [updatedTodo, setUpdatedTodo] = useState({ title: "", details: "" });

const completedTodos = useMemo(() => todos.filter(t => t.isComplete), [todos]);
const nonCompletedTodos = useMemo(() => todos.filter(t => !t.isComplete), [todos]);

let todosToBeRender = todos;
if (displayedTodosType === "completed") todosToBeRender = completedTodos;
else if (displayedTodosType === "non-completed") todosToBeRender = nonCompletedTodos;

useEffect(() => {
dispatch ({type:'get'})
}, []);

function changeDisplayType(e) {
setDisplayedTodosType(e.target.value);
}

function handelAddClick() {
  dispatch({type:"added",
    payload:{
      title:titleInput
    }})
setTitleInput("");
showHideToast("تمت اضافة المهمة بنجاح.");
}

function openDeleteDialog(todo) {
setDialogTodo(todo);
setShowDeleteDialog(true);
}

function openUpdateDialog(todo) {
setDialogTodo(todo);
setUpdatedTodo({ title: todo.title, details: todo.details });
setShowUpdateDialog(true);
}

function handelDeleteDiagleClose() {
setShowDeleteDialog(false);
}

function handelDeleteConfirm() {
  dispatch({type:'deleted',payload:{id:dialogTodo.id}})
setShowDeleteDialog(false);
showHideToast("تمت حذف المهمة بنجاح.");
}

function handelUpdateClose() {
setShowUpdateDialog(false);
}

function handelUpdateConfirm() {
  dispatch({type:"updated",
    payload:{
      id: dialogTodo.id,  
      title: updatedTodo.title,   
      details: updatedTodo.details
    }
  })
setShowUpdateDialog(false);
showHideToast("تمت تحديث المهمة بنجاح.");
}

const todoJsx = todosToBeRender.map(t => ( <Todo key={t.id} todo={t} showDelete={openDeleteDialog} showUpdate={openUpdateDialog} />
));

return (
<>
{/* Delete Dialog */}
<Dialog
style={{ direction: 'rtl' }}
onClose={handelDeleteDiagleClose}
open={showDeleteDialog}
aria-labelledby="alert-dialog-title"
aria-describedby="alert-dialog-description"
> <DialogTitle id="alert-dialog-title">هل أنت متأكد من حذف المهمة؟</DialogTitle> <DialogContent> <DialogContentText id="alert-dialog-description">
لا يمكنك التراجع عن الحذف بعد اتمامه </DialogContentText> </DialogContent> <DialogActions> <Button onClick={handelDeleteDiagleClose}>اغلاق</Button> <Button autoFocus onClick={handelDeleteConfirm}>نعم قم بالحذف</Button> </DialogActions> </Dialog>

```
  {/* Update Dialog */}
  <Dialog
    style={{ direction: 'rtl' }}
    onClose={handelUpdateClose}
    open={showUpdateDialog}
    aria-labelledby="alert-dialog-title"
    aria-describedby="alert-dialog-description"
  >
    <DialogTitle id="alert-dialog-title">هل أنت متأكد من تعديل المهمة؟</DialogTitle>
    <DialogContent>
      <TextField
        autoFocus
        required
        margin="dense"
        label="عنوان المهمة"
        fullWidth
        variant="standard"
        value={updatedTodo.title}
        onChange={(e) => setUpdatedTodo({ ...updatedTodo, title: e.target.value })}
      />
      <TextField
        margin="dense"
        label="التفاصيل"
        fullWidth
        variant="standard"
        value={updatedTodo.details}
        onChange={(e) => setUpdatedTodo({ ...updatedTodo, details: e.target.value })}
      />
    </DialogContent>
    <DialogActions>
      <Button onClick={handelUpdateClose}>اغلاق</Button>
      <Button autoFocus onClick={handelUpdateConfirm}>تأكيد</Button>
    </DialogActions>
  </Dialog>

  {/* Todo List Card */}
  <Container maxWidth="sm">
    <Card sx={{ minWidth: 275 }} style={{ maxHeight: "90vh", overflow: "scroll" }}>
      <CardContent>
        <Typography variant="h1" style={{ fontWeight: "bold" }}>مهامي</Typography>
        <Divider />
        <ToggleButtonGroup
          style={{ direction: "ltr", marginTop: "30px" }}
          value={displayedTodosType}
          exclusive
          onChange={changeDisplayType}
          aria-label="Platform"
          color='primary'
        >
          <ToggleButton value="non-completed">غير المنجز</ToggleButton>
          <ToggleButton value="completed">المنجز</ToggleButton>
          <ToggleButton value="all">الكل</ToggleButton>
        </ToggleButtonGroup>
        {todoJsx}
        <Grid container spacing={2} style={{ marginTop: "20px" }}>
          <Grid size={8} sx={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
            <TextField
              id="outlined-basic"
              label="عنوان المهمة"
              variant="outlined"
              style={{ width: '100%' }}
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
            />
          </Grid>
          <Grid size={4} sx={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
            <Button
              variant="contained"
              style={{ width: "100%", height: "100%" }}
              onClick={handelAddClick}
              disabled={titleInput.length === 0}
            >
              اضافة
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  </Container>
</>

);
}
