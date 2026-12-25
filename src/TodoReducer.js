export default function todosReducer(todos, action) {


    switch (action.type) {
        case 'deleted': {
            if (confirm('Tem certeza que deseja deletar?')) {
                return todos.filter(f => f.id !== action.id);
            }
        }

        case 'toggleIsDone': {
            return(todos.map(f => {
                if (f.id === action.id) {
                    f.isDone = !action.isDone;
                    return f
                } else {
                    return f

                }


            }

            ));
        }










    }

}