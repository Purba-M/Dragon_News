import React, { use, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import userIcon from '../assets/user.png'
import { Authcontext } from '../provider/AuthProvider';

const Navbar = () => {
    const{user,logout}=use(Authcontext)
    const handlelogout=()=>{
        console.log("user trying to logout")
        logout().then(()=>{
        alert('you logged out')
        }).catch((error)=>{
        console.log(error)
        })
    }
    return (
        <div className='flex justify-between items-center'>
            <div className=''>{user &&user.email}</div>
            <div className='nav flex gap-5'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='login-btn flex gap-5'>
                <img src={userIcon}></img>
                {
                    user?(<button onClick={handlelogout} className='btn btn-primary px-10 py-2'>Logout</button>):<Link to='/auth/login' className='btn btn-primary px-10 py-2'>
                    Login
                </Link>
                }
                
            </div>
        </div>
    );
};

export default Navbar;