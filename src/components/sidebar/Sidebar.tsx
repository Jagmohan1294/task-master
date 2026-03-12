import './Sidbar.scss';
import { Location } from '../../types/locations';
import { useState } from 'react';

interface SidebarProps {
    data: Location[];
    setLocation: (location: Location) => void;
}

const SidebarLocationItem = ({ location, setLocation }: { location: Location, setLocation: (location: Location) => void }) => {

    const [isOpen, setIsOpen] = useState(false);


    const handleClick = () => {
    if (location.floorplan) {
        setLocation(location);
    }
        setIsOpen(!isOpen);
    }

    return (
        <div className="sidebar-location-item" key={location.id}>
            <button onClick={handleClick}>{location.children?.length && location.children.length > 0 ? (isOpen ? '▼' : '▶') : ''} {location.name} </button>
            {isOpen && location.children?.map((child: Location) => (
                <SidebarLocationItem key={child.id} location={child} setLocation={setLocation} />
            ))}
        </div>
    )
}


const Sidebar = ({ data, setLocation }: SidebarProps) => {

    const renderLocations = (locations: Location[]) => {
        return locations.map((location: Location) => (
            <SidebarLocationItem key={location.id} location={location} setLocation={setLocation} />
        ));
    }

    return (
        <div className="sidebar">
            {renderLocations(data)}
        </div>
    )
}

export default Sidebar;  