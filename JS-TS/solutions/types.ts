interface Todo {
    id:number;
    title:string;
    description?:string;
    status: TodoStatus;
    readonly createdAT: Date;
}

enum TodoStatus {
    PENDING = 'PENDING',
    IN_PROGRESS ='IN_PROGRESS',
    COMPLETED = 'COMPLETED',
}

// TODO Task 1: NewTodo = Todo without id, createdAt and status
type NewTodo = Omit<Todo, 'id'| 'createdAT' | 'status'>;

export { Todo, TodoStatus, NewTodo };