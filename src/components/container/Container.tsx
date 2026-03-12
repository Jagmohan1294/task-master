import './Container.scss';

interface ContainerProps {
    locationName?: string;
    locationFloorplan?: React.ReactNode;
}

const Container = ({ locationName, locationFloorplan }: ContainerProps) => {    
    return (
        <div className="container">
            <h1>{locationName}</h1>
            {locationFloorplan}
        </div>
    )
}

export default Container;