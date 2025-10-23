import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const Sociallogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>Log in with </h2>
            <div className='grid space-y-3 '>
                <button className='btn w-full btn-outline'><FcGoogle size={20} />Login With Google</button>
                <button className='btn w-full btn-outline'><FaGithub size={20}/>Login With Github</button>
            </div>
        </div>
    );
};

export default Sociallogin;