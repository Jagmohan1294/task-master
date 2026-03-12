import React, { useState, lazy, Suspense } from 'react';
import './App.scss';
import {Description} from "./Description";

const Implementation = lazy(() => import('./components/implementation/Implementation'));

export const App = () => {
    const [isDescription, setIsDescription ] = useState(true)

    return (
        <div className="App">
           <div className={'tabs'}>
               <button onClick={() => setIsDescription(true)} className={isDescription ? 'active' : ''}>Description</button>
               <button onClick={() => setIsDescription(false)} className={!isDescription ? 'active' : ''}>Implementation</button>
           </div>

            <div className={'content'}>
                {isDescription ? <Description /> : 
                <Suspense fallback={<div>Loading...</div>}>
                    <Implementation />
                </Suspense>}
            </div>
        </div>
    );
}

export default App;
