import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaQuoteLeft } from "react-icons/fa";


export default function TestemonialSlider() {

    const testimonials = [
        {
            name: "Michael S",
            role: "Medical Treatment",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore provident assumenda quibusdam praesentium quisquam ducimus labore tempora, nulla magni, aut ullam rerum, laudantium doloribus ipsa necessitatibus dicta quasi nihil voluptatum veritatis quis error aspernatur fugiat perspiciatis! Laboriosam sequi nesciunt consequatur.",
        },
        {
            name: "Sarah W",
            role: "Dental Care Patient",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore provident assumenda quibusdam praesentium quisquam ducimus labore tempora, nulla magni, aut ullam rerum, laudantium doloribus ipsa necessitatibus dicta quasi nihil voluptatum veritatis quis error aspernatur fugiat perspiciatis! Laboriosam sequi nesciunt consequatur.",
        },
        {
            name: "David R",
            role: "Surgery Patient",
            image: "https://randomuser.me/api/portraits/men/65.jpg",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore provident assumenda quibusdam praesentium quisquam ducimus labore tempora, nulla magni, aut ullam rerum, laudantium doloribus ipsa necessitatibus dicta quasi nihil voluptatum veritatis quis error aspernatur fugiat perspiciatis! Laboriosam sequi nesciunt consequatur.",
        },
    ];


    return (
        <>
            <section className="bg-teal-600 py-16 md:px-0 sm:px-4 px-2">
                <div className="max-w-6xl mx-auto text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">
                        Patient’s Testimonial
                    </h2>
                    <p className="text-gray-200 mb-10">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nec
                        arcu ut augue tincidunt volutpat.
                    </p>

                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        autoplay={{ delay: 4000 }}
                        loop={true}
                        pagination={{ clickable: true }}
                        navigation
                        breakpoints={{
                            768: { slidesPerView: 2 },
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <SwiperSlide key={index}>
                                <div className="bg-white text-gray-700 rounded-xl p-10 shadow-lg relative">
                                    <FaQuoteLeft className="absolute text-teal-600 text-3xl -top-6 left-6 bg-white rounded-full p-2 shadow-md" />
                                    <div className="flex items-center gap-4 mb-4">
                                        <img
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                        <div>
                                            <h4 className="font-semibold">{testimonial.name}</h4>
                                            <p className="text-sm text-gray-500">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-sm leading-relaxed">{testimonial.text}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </>
    )
}
