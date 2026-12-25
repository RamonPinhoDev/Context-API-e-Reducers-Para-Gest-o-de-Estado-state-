import Todo from './Todo.jsx';
import { useContext } from 'react';
import {TodoContext} from '../TodoContext.js'

/* const initialTodos = [
  { id: 0, title: 'Do Groceries', description: 'Buy apples, rice, juice and toilet paper.', isDone: true },
  { id: 1, title: 'Study React', description: 'Understand context & reducers.', isDone: false},
  { id: 2, title: 'Learn Redux', description: 'Learn state management with Redux', isDone: false }
]; */


function TodosList() {
const store = useContext(TodoContext);


function deleteHandler(id){
if(confirm('tem certeza que  deseja deletar?')){
  store.dispatch({
    type:'deleted',
    id:id
  });
//store.setTodos(store.todos.filter(f=> f.id !==id));
}
}

function toggleIsDoneHandler(id){
   store.dispatch({
    type:'toggleIsDone',
    id:id
  });




}

  return (
    <>
        <div className="todos">
            { store.todos.map(todo =>
              <Todo
              todo={todo}
              key= {todo.id}
              deleteTodo={(id)=> deleteHandler(id)}
              toggleIsDone ={(id)=> toggleIsDoneHandler(id)}
            />
            )}
            
        </div>
    </>
  )
}

export default TodosList