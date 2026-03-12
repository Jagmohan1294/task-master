import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import Header from './Header';
import { StateContext } from '../../state/StateContext';

const renderHeader = (overrides = {}) => {
    const defaultContext = {
        color: '' as const,
        shape: '' as const,
        setColor: jest.fn(),
        setShape: jest.fn(),
        location: { id: '', name: '', children: [], floorplan: '' },
        setLocation: jest.fn(),
        flipped: false,
        toggleFlipped: jest.fn(),
        ...overrides,
    };

    return {
        ...render(
            <StateContext.Provider value={defaultContext}>
                <Suspense fallback={<div>Loading...</div>}>
                    <Header />
                </Suspense>
            </StateContext.Provider>
        ),
        context: defaultContext,
    };
};

describe('Header', () => {
    it('renders the Toggle button', async () => {
        renderHeader();

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /toggle/i })).toBeInTheDocument();
        });
    });

    it('renders the color dropdown with all color options', async () => {
        renderHeader();

        await waitFor(() => {
            expect(screen.getByText('No Color')).toBeInTheDocument();
        });
        expect(screen.getByText('emerald')).toBeInTheDocument();
        expect(screen.getByText('copper')).toBeInTheDocument();
    });

    it('renders the shape dropdown with all shape options', async () => {
        renderHeader();

        await waitFor(() => {
            expect(screen.getByText('All')).toBeInTheDocument();
        });
        expect(screen.getByText('Stars')).toBeInTheDocument();
        expect(screen.getByText('Rectangles')).toBeInTheDocument();
        expect(screen.getByText('Circles')).toBeInTheDocument();
    });

    it('calls toggleFlipped when Toggle is clicked', async () => {
        const { context } = renderHeader();

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /toggle/i })).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole('button', { name: /toggle/i }));

        expect(context.toggleFlipped).toHaveBeenCalledTimes(1);
    });

    it('calls setColor when a color is selected', async () => {
        const { context } = renderHeader();

        await waitFor(() => {
            expect(screen.getByText('No Color')).toBeInTheDocument();
        });

        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[0], { target: { value: 'emerald' } });

        expect(context.setColor).toHaveBeenCalledWith('emerald');
    });

    it('calls setShape when a shape is selected', async () => {
        const { context } = renderHeader();

        await waitFor(() => {
            expect(screen.getByText('All')).toBeInTheDocument();
        });

        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[1], { target: { value: 'circles' } });

        expect(context.setShape).toHaveBeenCalledWith('circles');
    });
});
