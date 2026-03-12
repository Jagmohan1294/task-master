import Header from '../header/Header';
import Sidebar from '../sidebar/Sidebar';
import Container from '../container/Container';
import './Implementation.scss';
import { locationsData } from '../../data/locations';
import { useContext } from 'react';
import { StateContext } from '../../state/StateContext';
import { renderSvg } from '../../utils/getSvg';
import { useSvgFill } from '../../hooks/useSvgFill';

const Implementation = () => {
   const { location, setLocation, color, shape, flipped } = useContext(StateContext);
   const LocationFloorplanImage = renderSvg(location?.floorplan || "");
   const svgCallbackRef = useSvgFill(color, shape, flipped);

   return (
        <div className="implementation">
            <Header />
            <div className="implementation-content">
                <Sidebar data={locationsData} setLocation={setLocation} />
                <Container
                    locationName={location.name}
                    locationFloorplan={LocationFloorplanImage ? <LocationFloorplanImage ref={svgCallbackRef} /> : null}
                />
            </div>
        </div>
    )
}

export default Implementation;
