import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../component/Header';
import Latest from '../component/Latest';
import Navbar from '../component/Navbar';
import Leftaside from '../component/homelayout/Leftaside';
import Rightaside from '../component/homelayout/Rightaside';


const Homelayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
            </header>
            <section className='w-11/12 mx-auto my-3'>
                 <Latest></Latest>
            </section>
            <nav className='w-11/12 mx-auto my-3'><Navbar></Navbar></nav>
            
           
            <main className='w-11/12 mx-auto my-3  grid grid-cols-12'>
           <aside className='col-span-3 sticky top-0 h-fit'><Leftaside></Leftaside></aside>
            <section className="main col-span-6 mx-7">
                <Outlet></Outlet>
            </section>
            <aside className='col-span-3 sticky top-0 h-fit'><Rightaside></Rightaside></aside>
            </main>
        </div>
    );
};

export default Homelayout;