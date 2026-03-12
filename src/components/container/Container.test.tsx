import { render, screen } from '@testing-library/react';
import Container from './Container';

describe('Container', () => {
    it('renders the location name', () => {
        render(<Container locationName="Building A" />);

        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Building A');
    });

    it('renders the floorplan when provided', () => {
        render(<Container locationFloorplan={<svg data-testid="floorplan" />} />);

        expect(screen.getByTestId('floorplan')).toBeInTheDocument();
    });

    it('renders without floorplan when not provided', () => {
        render(<Container locationName="Building B" />);

        expect(screen.getByRole('heading')).toHaveTextContent('Building B');
        expect(screen.queryByTestId('floorplan')).not.toBeInTheDocument();
    });

    it('renders empty heading when locationName is not provided', () => {
        render(<Container />);

        expect(screen.getByRole('heading', { level: 1 })).toBeEmptyDOMElement();
    });
});
