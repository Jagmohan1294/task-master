import { render, screen, fireEvent } from '@testing-library/react';
import Sidebar from './Sidebar';
import { Location } from '../../types/locations';

const mockData: Location[] = [
    {
        id: '1',
        name: 'Germany',
        children: [
            {
                id: '1-1',
                name: 'Berlin',
                children: [
                    { id: '1-1-1', name: 'Building A', floorplan: 'floor1.svg' },
                ],
            },
        ],
    },
    {
        id: '2',
        name: 'France',
        children: [
            {
                id: '2-1',
                name: 'Paris',
                children: [
                    { id: '2-1-1', name: 'Building D', floorplan: 'floor_plan.svg' },
                ],
            },
        ],
    },
];

describe('Sidebar', () => {
    it('renders top-level locations', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        expect(screen.getByText(/Germany/)).toBeInTheDocument();
        expect(screen.getByText(/France/)).toBeInTheDocument();
    });

    it('does not render children initially', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        expect(screen.queryByText(/Berlin/)).not.toBeInTheDocument();
        expect(screen.queryByText(/Building A/)).not.toBeInTheDocument();
    });

    it('expands children when a parent is clicked', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        fireEvent.click(screen.getByText(/Germany/));

        expect(screen.getByText(/Berlin/)).toBeInTheDocument();
    });

    it('expands nested children on successive clicks', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        fireEvent.click(screen.getByText(/Germany/));
        fireEvent.click(screen.getByText(/Berlin/));

        expect(screen.getByText(/Building A/)).toBeInTheDocument();
    });

    it('collapses children when clicked again', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        fireEvent.click(screen.getByText(/Germany/));
        expect(screen.getByText(/Berlin/)).toBeInTheDocument();

        fireEvent.click(screen.getByText(/Germany/));
        expect(screen.queryByText(/Berlin/)).not.toBeInTheDocument();
    });

    it('calls setLocation when a leaf node with floorplan is clicked', () => {
        const setLocation = jest.fn();
        render(<Sidebar data={mockData} setLocation={setLocation} />);

        fireEvent.click(screen.getByText(/Germany/));
        fireEvent.click(screen.getByText(/Berlin/));
        fireEvent.click(screen.getByText(/Building A/));

        expect(setLocation).toHaveBeenCalledTimes(1);
        expect(setLocation).toHaveBeenCalledWith({
            id: '1-1-1',
            name: 'Building A',
            floorplan: 'floor1.svg',
        });
    });

    it('does not call setLocation when a parent node without floorplan is clicked', () => {
        const setLocation = jest.fn();
        render(<Sidebar data={mockData} setLocation={setLocation} />);

        fireEvent.click(screen.getByText(/Germany/));

        expect(setLocation).not.toHaveBeenCalled();
    });

    it('shows expand indicator for nodes with children', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        const expandIndicators = screen.getAllByText(/▶/);
        expect(expandIndicators).toHaveLength(2);
    });

    it('changes expand indicator to collapse after clicking', () => {
        render(<Sidebar data={mockData} setLocation={jest.fn()} />);

        fireEvent.click(screen.getByText(/Germany/));

        expect(screen.getByText(/▼/)).toBeTruthy();
    });

    it('renders nothing when data is empty', () => {
        render(<Sidebar data={[]} setLocation={jest.fn()} />);

        expect(screen.queryAllByRole('button')).toHaveLength(0);
    });
});
