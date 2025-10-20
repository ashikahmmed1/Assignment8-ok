import React from 'react';
import { PulseLoader } from 'react-spinners';

const LodingSpiner = () => {
    return (
        <div className='flex justify-center items-center mt-[calc(100vh-450px)]'>
            <PulseLoader></PulseLoader>

        </div>
    );
};

export default LodingSpiner;