import React from 'react';
// TODO: STRUCTURE - Rename logo.svg to something meaningful or remove if unused
import logo from '../../logo.svg';
// TODO: STRUCTURE - Convert App.css to CSS module (App.module.css) for consistency
import './App.css';
// TODO: STRUCTURE - MainApp component name is confusing - rename to TodoList or TodoContainer
import MainApp from '../MainApp';
import {
    useSelector,
} from 'react-redux';

// TODO: STRUCTURE - Component file naming: use PascalCase for component files (App.tsx not index.tsx)
// TODO: STRUCTURE - Move App component to src/App.tsx or src/views/App.tsx for multi-screen support
function App() {
    // TODO: TYPE_SAFETY - Extract inline type annotation to properly typed selector hook (create RootState type)
    // TODO: REDUX_PATTERN - Use properly typed useSelector with RootState instead of inline type
    const todos = useSelector((state: {list: { todos: any[] }}) => state.list.todos);
  return (
      // TODO: CODE_QUALITY - Replace Russian comment with English for consistency
      // туду лист для юзеров:
    <div className="App main">
      <header className="App-header">
        TODO list with users:
        {/* TODO: CODE_QUALITY - Remove commented/dead code (img element) */}
        {/*<img src={logo} className="App-logo" alt="logo" />*/}
      </header>
        {/* MAIN APP: */}
        {/* TODO: REDUX_PATTERN - Remove redundant todos prop - MainApp should connect to Redux directly */}
        <MainApp todos={todos}/>

        <footer className='App-footer'>
              <a
                href="https://example.org"
                target="_blank"
                className={"App-footer-link"}
              >
                All right reserved
              </a>
        </footer>
    </div>
  );
}

export default App;
