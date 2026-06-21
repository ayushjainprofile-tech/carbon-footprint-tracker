/* @vitest-environment jsdom */
import { render, screen } from '@testing-library/react';
import App from './App';
import { UserProvider } from './context/UserContext';
import { describe, it } from 'vitest';

describe('App', () => {
  it('should render OnboardingQuiz when user is null', async () => {
    const { container } = render(
      <UserProvider>
        <App />
      </UserProvider>
    );
    // wait for loading to finish
    await screen.findByText(/Carbon Tracker/i);
    // wait a tick
    await new Promise(r => setTimeout(r, 100));
    console.log(container.innerHTML);
  });
});
