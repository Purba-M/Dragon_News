import React from 'react';
import Marquee from 'react-fast-marquee';

const Latest = () => {
    return (
        <div className='flex items-center bg-base-200 gap-4'>
            <p className='base-text-200 bg-secondary px-3 py-2'>Latest</p>
            <Marquee speed={50} pauseOnHover={true}>
                <p className='font-bold'>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                </Marquee>
            
        </div>
    );
};

export default Latest;