import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './UserSelect.module.css';

type UserSelectProps = {
    user?: number,
    idx: number,
}

function UserSelect(props: UserSelectProps) {
    const dispatch = useDispatch();
    // TODO: TYPE_SAFETY - Extract inline type to proper RootState interface and typed selector
    const todos = useSelector((state: {list: { todos: any[] }}) => state.list.todos);
    // TODO: REACT_PRACTICE - Add error handling for fetch API call (try/catch or .catch)
    // TODO: REACT_PRACTICE - Add loading state for better UX while fetching users
    // TODO: TYPE_SAFETY - Add proper typing for fetch response (User[] interface)
    // TODO: STRUCTURE - Move API call to custom hook (useUsers) or Redux thunk
    React.useEffect(
        () => {
            // TODO: CODE_QUALITY - Remove console.log from production code
            console.log('userSelect');
            // TODO: CODE_QUALITY - Remove unnecessary trailing comma after users.json()
            fetch('https://jsonplaceholder.typicode.com/users/').then(
                (users) => users.json(),
            ).then(users => setOptions(users))
        },
        [],
    )
    // TODO: REACT_PRACTICE - Fix hooks order - useState should be declared before useEffect (Rules of Hooks)
    // TODO: TYPE_SAFETY - Replace `any[]` with proper User[] type definition
    const [options, setOptions] = React.useState([]);

    const { idx } = props;
    // TODO: REDUX_PATTERN - Create dedicated action (setTodoUser) instead of manipulating array in component
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const changedTodos = todos.map((t, index) => {
            const res = { ...t }
            // TODO: CODE_QUALITY - Replace loose equality `==` with strict equality `===`
            if (index == idx) {
                console.log('props.user', props.user);
                res.user = e.target.value;
            }
            return res;
        })
        dispatch({type: 'CHANGE_TODO', payload: changedTodos})
    }

    return (
        // TODO: REACT_PRACTICE - Add `value={props.user}` to select element to show currently selected user from prop
        <select name="user" className={styles.user} onChange={handleChange}>
            {/* TODO: REACT_PRACTICE - Add `key` prop to option elements (key={user.id}) */}
            {options.map((user: any) => <option value={user.id}>{user.name}</option>)}
        </select>
    );
}

export default UserSelect;
