import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import Implementation from './Implementation';
import { StateProvider } from '../../state/StateContext';

jest.mock('../../hooks/useSvgFill', () => ({
    useSvgFill: () => null,
}));

jest.mock('../../utils/getSvg', () => ({
    renderSvg: (floorplan: string) => {
        if (!floorplan) return null;
        return (props: any) => <svg data-testid="mock-svg" {...props} />;
    },
}));

const renderImplementation = () => {
    return render(
        <StateProvider>
            <Suspense fallback={<div>Loading...</div>}>
                <Implementation />
            </Suspense>
        </StateProvider>
    );
};

describe('Implementation', () => {
    it('renders the header with Toggle, color and shape dropdowns', async () => {
        renderImplementation();

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /toggle/i })).toBeInTheDocument();
        });
        expect(screen.getAllByRole('combobox')).toHaveLength(2);
    });

    it('renders the sidebar with location data', async () => {
        renderImplementation();

        await waitFor(() => {
            expect(screen.getByText(/Germany/)).toBeInTheDocument();
        });
        expect(screen.getByText(/France/)).toBeInTheDocument();
    });

    it('shows default "Select location" text', async () => {
        renderImplementation();

        await waitFor(() => {
            expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Select location');
        });
    });

    it('updates location name when a leaf node is selected', async () => {
        renderImplementation();

        await waitFor(() => {
            expect(screen.getByText(/Germany/)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Germany/));
        fireEvent.click(screen.getByText(/Berlin/));
        fireEvent.click(screen.getByText(/Building A/));

        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Building A');
    });

    it('renders the SVG floorplan when a location is selected', async () => {
        renderImplementation();

        await waitFor(() => {
            expect(screen.getByText(/Germany/)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Germany/));
        fireEvent.click(screen.getByText(/Berlin/));
        fireEvent.click(screen.getByText(/Building A/));

        expect(screen.getByTestId('mock-svg')).toBeInTheDocument();
    });

    it('does not render SVG before a location is selected', async () => {
        renderImplementation();

        await waitFor(() => {
            expect(screen.getByText(/Germany/)).toBeInTheDocument();
        });

        expect(screen.queryByTestId('mock-svg')).not.toBeInTheDocument();
    });
});
