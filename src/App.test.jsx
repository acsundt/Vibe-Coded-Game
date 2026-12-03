import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from './App.jsx';

afterEach(cleanup);

const clickColumn0 = () => fireEvent.click(screen.getByLabelText(/^Column 0, row 5/));

describe('App', () => {
  it('drops a disc to the bottom and passes the turn', () => {
    render(<App />);
    clickColumn0();
    expect(screen.getByLabelText('Column 0, row 0: red')).toBeTruthy();
    expect(screen.getByText("Yellow's turn")).toBeTruthy();
  });

  it('rejects a full column without losing the turn', () => {
    render(<App />);
    for (let i = 0; i < 7; i++) clickColumn0();
    expect(screen.getByText('Column 0 is full. Red, choose another column.')).toBeTruthy();
    expect(screen.getByText("Red's turn")).toBeTruthy();
  });

  it('announces the winner and stops accepting moves', () => {
    render(<App />);
    for (const col of [3, 3, 4, 4, 5, 5, 6, 0]) {
      fireEvent.click(screen.getByLabelText(new RegExp(`^Column ${col}, row 5`)));
    }
    expect(screen.getByText('Red wins!')).toBeTruthy();
    expect(screen.getByLabelText('Column 0, row 0: empty')).toBeTruthy();
  });

  it('keeps the score when playing again, with Red moving first', () => {
    render(<App />);
    for (const col of [3, 3, 4, 4, 5, 5, 6]) {
      fireEvent.click(screen.getByLabelText(new RegExp(`^Column ${col}, row 5`)));
    }
    fireEvent.click(screen.getByText('Play again'));
    expect(screen.getByLabelText('Red score: 1')).toBeTruthy();
    expect(screen.getByLabelText('Yellow score: 0')).toBeTruthy();
    expect(screen.getByLabelText('Column 3, row 0: empty')).toBeTruthy();
    expect(screen.getByText("Red's turn")).toBeTruthy();
  });
});