import React from "react";
import SliderModule from "react-slick";
import { Sparkles } from 'lucide-react'
import { useNavigate } from "react-router-dom";

const Slider = SliderModule.default;
export default function SimpleSlider({ data }) {
    const navigate = useNavigate()
    let settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: true,
    };
    return (
        <Slider {...settings}>
            {data.map((ele, index) => {
                return (
                    <div>
                        <div className="grid md:grid-cols-2 bg-[#493fd7] rounded-lg items-center px-7 py-5 md:py-15 w-full" key={index}>
                            <div className="max-md:order-2">
                                <h2 className="font-semibold text-2xl md:text-3xl lg:text-5xl flex items-center justify-start gap-3 text-white mb-5"><Sparkles size={18} className="text-white/70" /> {ele.h1}</h2>
                                <p className="text-white/80">{ele.p}</p>
                                <div>
                                    <button onClick={() => navigate('/shop')} className="mt-6 px-8 py-2 bg-white text-gray-900 font-semibold rounded-md shadow-lg hover:bg-gray-200 transition-all duration-300 cursor-pointer">
                                        View Now
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center justify-center md:justify-end max-md:order-1">
                                <img src={ele.images} className="w-full mb-3 md:m-0 md:w-100 h-96 py-3" />
                            </div>
                        </div>
                    </div>
                )
            })}
        </Slider>
    );
}