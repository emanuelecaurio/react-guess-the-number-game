import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GuessNumberGame from './GuessNumberGame';

test('Shows error message for empty input', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const guessButton = screen.getByRole('button', { name: /Guess/i });
    fireEvent.click(guessButton);
    expect(screen.getByText(/Please provide a valid number!/i)).toBeInTheDocument();
})
test('Shows error message for non-numeric input', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    fireEvent.change(input, { target: { value: 'abc' } });
    const guessButton = screen.getByRole('button', { name: /Guess/i });
    fireEvent.click(guessButton);
    expect(screen.getByText(/Please provide a valid number!/i)).toBeInTheDocument();
});

test('Increments attempt counter on each guess', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });

    fireEvent.change(input, { target: { value: '50' } });
    fireEvent.click(guessButton);
    expect(screen.getByText(/Attempts: 1/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '30' } });
    fireEvent.click(guessButton);
    expect(screen.getByText(/Attempts: 2/i)).toBeInTheDocument();
});

test('Allows entering a number and clicking Guess', async () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });

    await userEvent.type(input, '42');
    fireEvent.click(guessButton);
    expect(screen.getByText(/Attempts:/i)).toBeInTheDocument();
});

test('Reset button clears attempts and input', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });
    const resetButton = screen.getByRole('button', { name: /Reset/i });
    fireEvent.change(input, { target: { value: '50' } });
    fireEvent.click(guessButton);
    expect(screen.getByText(/Attempts: 1/i)).toBeInTheDocument();

    fireEvent.click(resetButton);
    expect(screen.getByText(/Attempts: 0/i)).toBeInTheDocument();
    expect(input.value).toBe('');
});

test('Does not show hint before 3 wrong attempts', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });
    fireEvent.change(input, { target: { value: '1' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '2' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(guessButton);

    const hint = screen.queryByText(/Hint:/i);
    expect(hint).not.toBeInTheDocument(); // will fail until feature implemented
});

test('Shows correct hint after 3 wrong attempts', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });

    // simulate 3 wrong guesses
    fireEvent.change(input, { target: { value: '1' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '2' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(guessButton);
    const hint = screen.getByText(/Hint:/i);
    expect(hint).toBeInTheDocument();
    expect(hint.textContent).toMatch(/Too low!|Too high!/i);
});

test('Resets hint after a correct guess', () => {

    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });

    // simulate wrong guesses
    fireEvent.change(input, { target: { value: '1' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '2' } });
    fireEvent.click(guessButton);
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(guessButton);
    // simulate correct guess
    fireEvent.change(input, { target: { value: '42' } }); // placeholder
    fireEvent.click(guessButton);
    const victoryText = screen.queryByText(/Correct/i);
    expect(victoryText).toBeInTheDocument();
});

test('Updates best score when user wins in fewer attempts', () => {
    const { unmount } = render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });

    // --- First game: win in 3 attempts ---
    fireEvent.change(input, { target: { value: '10' } });
    fireEvent.click(guessButton);

    fireEvent.change(input, { target: { value: '20' } });
    fireEvent.click(guessButton);

    fireEvent.change(input, { target: { value: '42' } }); // correct
    fireEvent.click(guessButton);

    const bestScoreEl = screen.getByText(/Best Score:/i);
    expect(bestScoreEl).toBeInTheDocument();
    expect(bestScoreEl.textContent).toMatch(/3/);

    // --- Start a new game ---
    unmount()
    render(<GuessNumberGame fixedVictoriousNumber={7} />);

    const input2 = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton2 = screen.getByRole('button', { name: /Guess/i });

    // Win in 1 attempt — should update best score
    fireEvent.change(input2, { target: { value: '7' } });
    fireEvent.click(guessButton2);

    const updatedBestScore = screen.getByText(/Best Score:/i);
    expect(updatedBestScore).toHaveTextContent(/1/);
});

test('Does not show "Best Score" before the game is won', () => {
    render(<GuessNumberGame fixedVictoriousNumber={42} />);
    const input = screen.getByPlaceholderText(/Enter your guess/i);
    const guessButton = screen.getByRole('button', { name: /Guess/i });

    // --- First wrong guess ---
    fireEvent.change(input, { target: { value: '10' } });
    fireEvent.click(guessButton);

    // --- Check that Best Score is NOT visible ---
    const bestScoreEl = screen.queryByText(/Best Score:/i);
    expect(bestScoreEl).toBeNull();
});