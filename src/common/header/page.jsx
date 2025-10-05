"use client";

import Link from 'next/link'
import React from 'react'
import { useMenu } from '../MenuProvider';
import { FaWhatsapp } from 'react-icons/fa';

const Header = () => {
    const { isOpen, setIsOpen } = useMenu();

    return (
        <>
            <header className="__stickedHeader ">
                <div className="__mainContainer flex items-center justify-between  py-3 min-h-[65px]">
                    <span className='text-lg font-semibold text-[#0066ff]'> Jai Hind Equipment </span>
                    {/* <img src="/assets/img/logo.png"
                        alt="website logo"
                        width={143}
                        height={56}
                    // priority
                    /> */}

                    <div className=' hidden md:block'>
                        <ul className="flex">
                            <li className="px-1 lg:px-2"><Link href="/" className="__navLinks  text-[#62a403]">Home</Link></li>
                            <li className="px-1 lg:px-2"><Link href="/#ourProduct" className="__navLinks">Products</Link></li>
                            <li className="px-1 lg:px-2"><Link href="/#ourService" className="__navLinks">Services</Link></li>
                            <li className="px-1 lg:px-2"><Link href="#" className="__navLinks">About Us</Link></li>
                            <li className="px-1 lg:px-2"><Link href="#" className="__navLinks">Enquiry</Link></li>
                        </ul>
                    </div>

                    <div className=' hidden md:block'>
                        {/* <button className='main_search_btn'><i className="fa-solid fa-magnifying-glass"></i></button> */}
                        <Link href="tel:8889114443" className="flex items-center gap-1">
                            <span className='text-[#25D366] text-lg flex mb-0.5'><FaWhatsapp /></span>
                            <span className='text-base leading-4'>8889114443</span>
                        </Link>
                    </div>

                    <div className='block md:hidden'>
                        <div className="hamburger-icon " id="icon" onClick={() => setIsOpen(!isOpen)}>
                            <div className="icon-1" id="a"></div>
                            <div className="icon-2" id="b"></div>
                            <div className="icon-3" id="c"></div>
                            <div className="clear"></div>
                        </div>

                        <div className='__mainMenu'>
                            <ul className="_otrMenu_bx ">
                                <div className='absolute h-full flex  md:hidden'><div className='__menuBlur'></div></div>
                                <div className='md:hidden mb-5'>
                                    <span className='text-lg font-semibold text-[#0066ff]'> Jai Hind Equipment </span>
                                    {/* <img src='/assets/img/my-sifarish_logo.svg' className='max-w-[120px] w-full' alt='Logo' /> */}
                                </div>
                                <li><Link href="/" className='text-[16px] font-normal text-[#62a403]'>Home</Link></li>
                                <li><Link href="/#ourProduct" className='text-[16px] font-normal'>Products</Link></li>
                                <li><Link href="/#ourService" className='text-[16px] font-normal'>Services</Link></li>
                                <li><Link href="#" className='text-[16px] font-normal'>About Us</Link></li>
                                <li><Link href="#" className='text-[16px] font-normal'>Enquiry</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header