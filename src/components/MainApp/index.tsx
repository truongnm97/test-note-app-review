import React from 'react';
import { Form } from 'react-bootstrap';
import { InputNewTodo } from '../InputNewTodo';
import UserSelect from '../UserSelect';
// TODO: STRUCTURE - Replace connect() HOC with Redux hooks (useSelector, useDispatch) - more modern approach
import { connect } from 'react-redux';
import styles from './MainApp.module.css';

// TODO: STRUCTURE - Extract types to types/todo.ts for reusability
type Todo = {
    title: string,
    user?: number,
    isDone: boolean,
}

type MainAppProps = {
    todos: Todo[],
    addTodo: (t: Todo) => void,
    changeTodo: (todos: Todo[]) => void,
}
type MainAppState = {
    todoTitle: string
};

// TODO: STRUCTURE - Rename MainApp to TodoList - clearer component purpose
// TODO: STRUCTURE - Rename 'Index' class to 'MainApp' to match file purpose
class Index extends React.Component<MainAppProps, MainAppState> {
    constructor(props: MainAppProps) {
        super(props);
        this.state = { todoTitle: '' }
    }
    handleTodoTitle = (todoTitle: string) => {
        this.setState({ todoTitle })
    }

    // TODO: TYPE_SAFETY - Replace `any` with proper Todo interface
    handleSubmitTodo = (todo: any) => {
        this.props.addTodo(todo)
    }

    render() {
        const { todoTitle } = this.state;
        // TODO: REACT_PRACTICE - CRITICAL: Anti-pattern - Modifying window object inside render causes side effects
        // TODO: REDUX_PATTERN - Move this logic to a Redux selector (mapStateToProps) instead of calculating in render
        // TODO: PERFORMANCE - This logic recalculates on every render unnecessarily - memoize with useMemo or selector
        window.allTodosIsDone = true;

        this.props.todos.map(t => {
            if (!t.isDone) {
                window.allTodosIsDone = false
            } else {
                window.allTodosIsDone = true
            }
        });

        return (
            <div>
                <Form.Check type="checkbox" label="all todos is done!" checked={window.allTodosIsDone}/>
                <hr/>
                <InputNewTodo todoTitle={todoTitle} onChange={this.handleTodoTitle} onSubmit={this.handleSubmitTodo}/>
                {this.props.todos.map((t, idx) => (
                    // TODO: REACT_PRACTICE - Missing `key` prop - add key={idx} or better yet, use a unique todo ID
                    <div className={styles.todo} >
                        {t.title}
                        <UserSelect user={t.user} idx={idx}/>
                        <Form.Check
                            style={{ marginTop: -8, marginLeft: 5 }}
                            type="checkbox" checked={t.isDone} onChange={(e) => {
                            // TODO: CODE_QUALITY - Extract inline onChange to class method (avoid creating function on every render)
                            // TODO: REDUX_PATTERN - Use Redux action creator (toggleTodo) instead of local state manipulation
                            const changedTodos = this.props.todos.map((t, index) => {
                                const res = { ...t }
                                // TODO: CODE_QUALITY - Replace loose equality `==` with strict equality `===`
                                if (index == idx) {
                                    res.isDone = !t.isDone;
                                }
                                return res;

                            })
                            this.props.changeTodo(changedTodos)

                        }}
                        />
                    </div>
                ))}
            </div>
        );
    }
}

// TODO: REDUX_PATTERN - Empty mapStateToProps - should select todos from Redux state: (state) => ({ todos: state.list.todos })
// TODO: REDUX_PATTERN - Extract inline dispatches to proper action creator functions for maintainability
export default connect(
    (state) => ({}),
    (dispatch) => ({
        addTodo: (todo: any) => {
            dispatch({type: 'ADD_TODO', payload: todo});
        },
        changeTodo: (todos: any) => dispatch({type: 'CHANGE_TODOS', payload: todos}),
        removeTodo: (index: number) => dispatch({type: 'REMOVE_TODOS', payload: index}),
    })

)(Index);
