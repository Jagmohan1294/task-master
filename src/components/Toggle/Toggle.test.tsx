import { render, screen, fireEvent } from '@testing-library/react';
import Toggle from './Toggle';

describe('Toggle', () => {
    it('renders a button with text "Toggle"', () => {
        render(<Toggle />);

        expect(screen.getByRole('button', { name: /toggle/i })).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
        const onClick = jest.fn();
        render(<Toggle onClick={onClick} />);

        fireEvent.click(screen.getByRole('button'));

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not throw when onClick is not provided', () => {
        render(<Toggle />);

        expect(() => {
            fireEvent.click(screen.getByRole('button'));
        }).not.toThrow();
    });

    it('has the "toggle" class name', () => {
        render(<Toggle />);

        expect(screen.getByRole('button')).toHaveClass('toggle');
    });
});
