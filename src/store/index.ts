import { configureStore } from '@reduxjs/toolkit'

// TODO: TYPE_SAFETY - Add State interface type definition for type-safe state management
// TODO: STRUCTURE - Split into store.ts (configuration) and todosSlice.ts (reducer logic)
// TODO: REDUX_PATTERN - Consider using Redux Toolkit's createSlice for reducer/action boilerplate reduction
export default configureStore({
    reducer: {
        // TODO: STRUCTURE - Rename 'list' to 'todos' - clearer domain naming
        // TODO: REDUX_PATTERN - Move reducer to separate slice file for better code organization
        list: (state = {todos: []}, action) => {
            // TODO: STRUCTURE - Create src/constants/actionTypes.ts for action type constants
            // TODO: REDUX_PATTERN - Extract action type strings to constants (ADD_TODO, REMOVE_TODO, CHANGE_TODOS)
            switch (action.type) {
                case 'ADD_TODO': {
                    // TODO: REDUX_PATTERN - CRITICAL: Mutating state directly (newState.todos.push) - use spread operator
                    // TODO: TYPE_SAFETY - Add proper Action type definitions instead of implicit any
                    const newState = state;
                    newState.todos.push(action.payload);
                    return newState;
                }
                case 'REMOVE_TODO': {
                    return {
                        ...state,
                        todos: state.todos.filter((t: any, index: number) => index !== action.payload),
                    };
                }
                case 'CHANGE_TODOS': {
                    return {
                        todos: action.payload,
                    };
                }
                default:
                    return state;
            }
        }
    }
})
