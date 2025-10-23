import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex justify-cdnter flex-col items-center gap-3'> 
           <img src={logo}></img>
           <p className='text-accent'>
            Journalism with and without fear
           </p>
           <p className='text-semibold text-accent'>{format(new Date(),"EEEE,MMMM MM,YYY")}</p>

        </div>
    );
};

export default Header;