import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useNavigate } from 'react-router';
import Footer from '../../components/Footer/Footer';

const Root = () => {
    const navigation = useNavigate()
  
    return (
        <div className='max-w-6xl mx-auto'>
            <Navbar></Navbar>
            {navigation.state === "loading" ? 
            <Loading /> : <Outlet />}
            {/* <Outlet></Outlet> */}
            <div className='lg:items-center flex sm: justify-center items-center my-7'>
                <button className="btn btn-outline btn-secondary text-blue-500 bg-gray-300">Secondary</button>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;