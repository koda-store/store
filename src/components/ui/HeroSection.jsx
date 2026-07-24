import React from 'react'
import { useNavigate } from 'react-router-dom'
import SimpleSlider from './MySlider'

import Chairs from '../../assets/chair.png'
import handfree from '../../assets/handfree.png'
import electroncs from '../../assets/electronics.png'
import laptop from '../../assets/laptop.png'
import smart_watch from '../../assets/smart_watch.png'

const Hero = () => {
    const navigate = useNavigate()
    const slide = [
        {
            h1: 'Modern Furniture',
            p: 'Transform your living space with modern, stylish, and comfortable furniture designed for every room. Discover premium-quality chairs that combine elegance, durability, and everyday comfort at unbeatable prices.',
            images: Chairs,
        },
        {
            h1: 'Premium Headphones',
            p: 'Enjoy immersive sound with our latest wireless headphones. Whether you love music, gaming, or taking calls, experience crystal-clear audio, long-lasting battery life, and exceptional comfort all day long.',
            images: handfree,
        },
        {
            h1: 'Powerful Laptops',
            p: 'Find high-performance laptops built for work, study, gaming, and creativity. Explore powerful processors, stunning displays, and reliable performance to keep you productive wherever you are.',
            images: laptop,
        },
        {
            h1: 'Smart Watches',
            p: 'Stay connected and take control of your health with advanced smart watches. Track your fitness, monitor your heart rate, receive notifications, and enjoy smart features that fit your lifestyle.',
            images: smart_watch,
        },
        {
            h1: 'Latest Electronics',
            p: 'Explore the newest collection of electronic devices featuring cutting-edge technology, premium quality, and incredible value. Shop your favorite gadgets with confidence and enjoy the best deals every day.',
            images: electroncs,
        },
    ];
    return (
        <div className='container'>
            <SimpleSlider data={slide} />
        </div>
    )
}

export default Hero