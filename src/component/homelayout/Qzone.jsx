import React from 'react';
import classImage from '../../assets/class.png'
import swimming from '../../assets/swimming.png'
import playground from '../../assets/playground.png'

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3 mt-5'>
            <h2 className='font-bold mb-5 mt-5'>Qzone</h2>
            <div className=''>
                <img src={swimming}></img>
                <img src={classImage}></img>
                <img src={playground}></img>
                

            </div>
        </div>
    );
};

export default Qzone;
