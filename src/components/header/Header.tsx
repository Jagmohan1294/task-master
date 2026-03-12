import { lazy, useContext } from 'react';
import './Header.scss';
import { StateContext } from '../../state/StateContext';
import { colorOptions, shapeOptions } from '../../constants/colors';

import Dropdown from '../shared/dropdown/Dropdown';

const Toggle = lazy(() => import('../Toggle/Toggle'));

const Header = () => {
    const { setColor, setShape, toggleFlipped } = useContext(StateContext);

    return (
        <div className="header">
            <div className="header-content">
                <Toggle onClick={toggleFlipped} />
                <Dropdown options={colorOptions} onChange={setColor} />
                <Dropdown options={shapeOptions} onChange={setShape} />
            </div>
        </div>
    )
}

export default Header;