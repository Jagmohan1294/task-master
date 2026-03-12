import { render, screen, fireEvent } from '@testing-library/react';
import Dropdown from './Dropdown';

const mockOptions = [
    { label: 'Red', value: 'red', id: '1' },
    { label: 'Blue', value: 'blue', id: '2' },
    { label: 'Green', value: 'green', id: '3' },
] as const;

describe('Dropdown', () => {
    it('renders nothing when options is undefined', () => {
        const { container } = render(<Dropdown />);

        expect(container.innerHTML).toBe('');
    });

    it('renders nothing when options is empty', () => {
        const { container } = render(<Dropdown options={[]} />);

        expect(container.innerHTML).toBe('');
    });

    it('renders all options', () => {
        render(<Dropdown options={mockOptions} />);

        expect(screen.getByText('Red')).toBeInTheDocument();
        expect(screen.getByText('Blue')).toBeInTheDocument();
        expect(screen.getByText('Green')).toBeInTheDocument();
    });

    it('renders a select element', () => {
        render(<Dropdown options={mockOptions} />);

        expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('calls onChange with the selected value', () => {
        const onChange = jest.fn();
        render(<Dropdown options={mockOptions} onChange={onChange} />);

        fireEvent.change(screen.getByRole('combobox'), { target: { value: 'blue' } });

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('blue');
    });

    it('does not throw when onChange is not provided', () => {
        render(<Dropdown options={mockOptions} />);

        expect(() => {
            fireEvent.change(screen.getByRole('combobox'), { target: { value: 'green' } });
        }).not.toThrow();
    });

    it('sets correct value attributes on options', () => {
        render(<Dropdown options={mockOptions} />);

        const options = screen.getAllByRole('option') as HTMLOptionElement[];
        expect(options[0].value).toBe('red');
        expect(options[1].value).toBe('blue');
        expect(options[2].value).toBe('green');
    });
});
