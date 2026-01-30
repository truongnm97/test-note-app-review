import React from 'react';
import styles from './InputNewTodo.module.css'

// TODO: STRUCTURE - Rename component to TodoInput - shorter and clearer
type InputNewTodoProps = {
    todoTitle: string,
    onChange: (todoTitle: string) => void,
    // TODO: TYPE_SAFETY - Replace `any` with proper Todo interface definition
    onSubmit: (todo: any) => void,

}
type InputNewTodoState = {
    value: string
}

// TODO: REACT_PRACTICE - Consider converting class component to functional component with hooks
export class InputNewTodo extends React.Component<InputNewTodoProps, InputNewTodoState> {
    // TODO: REACT_PRACTICE - componentDidUpdate is overhead here; use fully controlled input instead
    componentDidUpdate(prevProps: Readonly<InputNewTodoProps>, prevState: Readonly<InputNewTodoState>, snapshot?: any) {
        if (this.props.todoTitle !== prevProps.todoTitle) {
            this.setState({value: this.props.todoTitle})
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.props.onChange(e.target.value);
    }

    handleKeyDown = (event: React.KeyboardEvent) => {
        // TODO: REACT_PRACTICE - Replace deprecated `keyCode` with `which` or `key` property (key === 'Enter')
        if (event.keyCode !== 13) {
            return;
        }

        event.preventDefault();

        // TODO: CODE_QUALITY - Replace `var` with `const` for block-scoped variable
        var val = this.state.value.trim();

        if (val) {
            this.props.onSubmit({
                // TODO: CODE_QUALITY - Use `val` instead of `this.state.value` for consistency (already trimmed)
                title: this.state.value,
                isDone: false,
            });
            this.props.onChange('');
        }
    }

    render() {
        return (
            <input
                className={styles['new-todo']}
                type="text"
                value={this.props.todoTitle}
                onChange={this.handleChange}
                onKeyDown={this.handleKeyDown}
                placeholder="What needs to be done?"
            />
        );
    }
}
