import { v4 as uuidv4 } from "uuid";
export default function todosReducer(currentTodos,action){
    switch (action.type){
        case 'added':{
            const newTodo = {
            id: uuidv4(),
            title: action.payload.title,
            details: "",
            isComplete: false
            };
            const updatedTodos = [...currentTodos, newTodo];
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        case 'deleted':{
                const updatedTodos = currentTodos.filter(
                    t => t.id !== action.payload.id);
                localStorage.setItem("todos", JSON.stringify(updatedTodos));
                return updatedTodos;

        }
        case 'updated':{
            const updatedTodosList = currentTodos.map(t =>{
                if (t.id === action.payload.id){
                    return { ...t, title: action.payload.title, details: action.payload.details }
                }
                else{
                    return t;
                }
            }
            );
            localStorage.setItem("todos", JSON.stringify(updatedTodosList));
            return updatedTodosList
        }
        case 'get':{
            const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
             return storageTodos;
        }
        case 'toggleCompleted':{
                const updatedTodos=currentTodos.map((t)=>{
      if (t.id === action.payload.id){
        const updatedTodo={
            ...t,isComplete: !t.isComplete
        }
        return updatedTodo
      }
      return t;
    });
        localStorage.setItem("todos",JSON.stringify(updatedTodos))
    return updatedTodos

        }
        default:{
            throw Error("Unknown Action"+ action.type);
        }
    }

    return [];


}