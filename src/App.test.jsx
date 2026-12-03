import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const clickColumn0 = () => fireEvent.click(screen.getByLabelText(/^Column 0, row 5/));

describe('App', () => {
  it('previews the current player only at the top of the hovered or focused column', () => {
    const { container } = render(<App />);
    const bottom = screen.getByLabelText('Column 2, row 0: empty');
    const top = screen.getByLabelText('Column 2, row 5: empty');
    fireEvent.mouseEnter(bottom);
    expect(container.querySelectorAll('.cell.preview').length).toBe(1);
    expect(top.classList.contains('preview')).toBe(true);
    expect(container.querySelector('.board').dataset.player).toBe('red');
    fireEvent.click(bottom);
    expect(container.querySelector('.board').dataset.player).toBe('yellow');
    fireEvent.mouseLeave(container.querySelector('.board'));
    expect(container.querySelector('.cell.preview')).toBeNull();
    fireEvent.focus(bottom);
    expect(top.classList.contains('preview')).toBe(true);
    fireEvent.blur(bottom);
    expect(container.querySelector('.cell.preview')).toBeNull();

    for (let i = 0; i < 5; i++) fireEvent.click(bottom);
    fireEvent.mouseEnter(bottom);
    expect(container.querySelector('.cell.preview')).toBeNull();
  });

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

  it('releases every chip, blocks moves during the fall, then accepts the next round', () => {
    vi.useFakeTimers();
    const { container } = render(<App />);
    for (const col of [3, 3, 4, 4, 5, 5, 6]) {
      fireEvent.click(screen.getByLabelText(new RegExp(`^Column ${col}, row 5`)));
    }
    fireEvent.click(screen.getByText('Play again'));

    const exiting = container.querySelectorAll('.falling-discs .disc');
    expect(exiting.length).toBe(7);
    expect(container.querySelectorAll('.falling-discs .red').length).toBe(4);
    expect(container.querySelectorAll('.falling-discs .yellow').length).toBe(3);
    expect(container.querySelectorAll('.board-cells .disc').length).toBe(0);
    expect(parseFloat(exiting[0].style.getPropertyValue('--exit-distance')))
      .toBeGreaterThanOrEqual(window.innerHeight);
    clickColumn0();
    expect(screen.getByLabelText('Column 0, row 0: empty')).toBeTruthy();

    // The fallback also handles interrupted animations and reduced motion.
    act(() => vi.advanceTimersByTime(1100));
    expect(container.querySelector('.falling-discs')).toBeNull();
    clickColumn0();
    expect(screen.getByLabelText('Column 0, row 0: red')).toBeTruthy();
    expect(screen.getByLabelText('Red score: 1')).toBeTruthy();
  });
});
