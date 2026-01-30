import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './index';

// TODO: STRUCTURE - Move tests to __tests__/ folder or co-locate as ComponentName.test.tsx (already done, good!)
// TODO: TESTING - Add comprehensive tests for all components (MainApp, InputNewTodo, UserSelect)
// TODO: TESTING - Add Redux store provider setup for component integration tests
// TODO: TESTING - Add mock setup for fetch API calls (for UserSelect component tests)
test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/All right reserved/i);
  expect(linkElement).toBeInTheDocument();
});
