import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Breadcrumb from './BreadCrumb';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import axios from 'axios';

import "swiper/css";
import "swiper/css/pagination";

// ─── DUMMY DATA ───────────────────────────────────────────────────────────────

const DUMMY_SERVICES = [
    { _id: 's1', service_name: 'Organic Farming',       description: 'We use 100% natural and certified organic methods to grow fresh, chemical-free produce on our sustainable farms, ensuring every bite is pure.',           icon: '🌱' },
    { _id: 's2', service_name: 'Same-Day Delivery',     description: 'Get farm-fresh produce delivered straight to your doorstep within hours of harvest, ensuring maximum freshness and nutritional value.',                   icon: '🚚' },
    { _id: 's3', service_name: 'Quality Assurance',     description: 'Every product undergoes rigorous quality checks before packing. We guarantee freshness, cleanliness, and peak nutrition on every single order.',         icon: '✅' },
    { _id: 's4', service_name: 'Seasonal Harvesting',   description: 'We grow and supply fresh produce in their natural season for the best taste, maximum nutrition, and reduced environmental impact.',                     icon: '🌾' },
    { _id: 's5', service_name: 'Custom Weekly Box',     description: "Personalise your weekly vegetable and fruit box based on your family's needs. Swap, add, or skip items anytime with our flexible plan.",               icon: '📦' },
    { _id: 's6', service_name: 'Wholesale Supply',      description: 'We partner with restaurants, hotels, and retailers to supply bulk organic produce with special pricing and guaranteed daily availability.',              icon: '🏪' },
];

const DUMMY_TESTIMONIALS = [
    { _id: 't1', name: 'Priya Sharma',    post: 'Home Chef',          feedback: 'AgroFarms has completely transformed my kitchen. The vegetables I get are so fresh you can taste the difference from the very first bite!',    initials: 'PS', color: '#4CAF50' },
    { _id: 't2', name: 'Rahul Verma',     post: 'Fitness Trainer',    feedback: 'As someone who prioritises nutrition, I fully trust AgroFarms. Their organic produce is consistently high quality and truly makes a difference.',  initials: 'RV', color: '#2196F3' },
    { _id: 't3', name: 'Anita Desai',     post: 'Restaurant Owner',   feedback: 'We source all our vegetables from AgroFarms and our customers always notice the superior freshness on their plates. Absolutely reliable!',        initials: 'AD', color: '#FF9800' },
    { _id: 't4', name: 'Karan Mehta',     post: 'Regular Customer',   feedback: 'The weekly subscription box is a fantastic service. Fresh, colourful, and delicious produce every week without fail. Highly recommended!',       initials: 'KM', color: '#9C27B0' },
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function Services() {
    const [services, setServices]         = useState(DUMMY_SERVICES);
    const [testimonials, setTestimonials] = useState(DUMMY_TESTIMONIALS);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const serviceRes = await axios.get('http://localhost:5000/api/get-services');
                const apiServices = Array.isArray(serviceRes.data) ? serviceRes.data : serviceRes.data.services || [];
                if (apiServices.length > 0) setServices(apiServices);

                const testiRes = await axios.get('http://localhost:5000/api/testimonials');
                const apiTestis = testiRes.data.data || [];
                if (apiTestis.length > 0) setTestimonials(apiTestis);
            } catch (error) {
                console.warn("Backend unavailable, showing demo data.");
            }
        };
        fetchData();
    }, []);

    // ── Modern Service Card ────────────────────────────────────────────────────
    const ServiceCard = ({ icon, photo, title, text }) => (
        <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: '36px 28px',
            marginBottom: '28px',
            boxShadow: '0 4px 24px rgba(76,175,80,0.08)',
            border: '1px solid #e8f5e9',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
            cursor: 'default',
            height: '100%',
        }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(76,175,80,0.20)';
                e.currentTarget.style.borderColor = '#4CAF50';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(76,175,80,0.08)';
                e.currentTarget.style.borderColor = '#e8f5e9';
            }}
        >
            {/* Icon bubble */}
            <div style={{
                width: '72px', height: '72px',
                background: 'linear-gradient(135deg, #4CAF50 0%, #2e7d32 100%)',
                borderRadius: '20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '34px', marginBottom: '22px',
                boxShadow: '0 6px 18px rgba(76,175,80,0.35)',
            }}>
                {photo
                    ? <img src={`/uploads/${photo}`} alt={title} style={{ width: '44px', height: '44px', objectFit: 'contain' }} />
                    : icon
                }
            </div>

            <h5 style={{ fontSize: '19px', fontWeight: '700', color: '#1a3c1a', marginBottom: '12px' }}>{title}</h5>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', margin: 0 }}>{text}</p>

            {/* Bottom line accent */}
            <div style={{
                marginTop: '22px', height: '3px', width: '40px',
                background: 'linear-gradient(90deg, #4CAF50, #81C784)',
                borderRadius: '4px',
                transition: 'width 0.3s ease',
            }}></div>
        </div>
    );

    // ── Modern Testimonial Card ────────────────────────────────────────────────
    const TestimonialCard = ({ testimonial }) => (
        <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: '32px',
            boxShadow: '0 6px 28px rgba(76,175,80,0.10)',
            border: '1px solid #f0f9f0',
            position: 'relative',
            margin: '8px 4px 28px',
        }}>
            {/* Big decorative quote */}
            <div style={{
                position: 'absolute', top: '16px', right: '22px',
                fontSize: '72px', color: '#e8f5e9',
                lineHeight: 1, fontFamily: 'Georgia, serif', userSelect: 'none',
            }}>"</div>

            {/* Star rating */}
            <div style={{ marginBottom: '14px' }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: '#FFC107', fontSize: '17px' }}>★</span>)}
            </div>

            <p style={{
                fontSize: '15px', color: '#555', lineHeight: '1.85',
                fontStyle: 'italic', marginBottom: '24px', position: 'relative', zIndex: 1,
            }}>
                "{testimonial.feedback || testimonial.description}"
            </p>

            {/* Divider */}
            <div style={{ height: '1px', background: '#e8f5e9', marginBottom: '20px' }}></div>

            {/* Author */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {testimonial.photo
                    ? <img src={`/uploads/${testimonial.photo}`} alt={testimonial.name} style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #4CAF50' }} />
                    : (
                        <div style={{
                            width: '54px', height: '54px', borderRadius: '50%',
                            background: testimonial.color || '#4CAF50',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: '800', fontSize: '20px',
                            flexShrink: 0,
                        }}>
                            {testimonial.initials || testimonial.name?.charAt(0)}
                        </div>
                    )
                }
                <div>
                    <h6 style={{ margin: 0, fontWeight: '700', fontSize: '16px', color: '#1a3c1a' }}>{testimonial.name}</h6>
                    <span style={{ fontSize: '13px', color: '#4CAF50', fontWeight: '600' }}>{testimonial.post}</span>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <Breadcrumb head="Services" sub="Our Services" />

            {/* SERVICES GRID */}
            <section id="services2" className="services-area2 pt-120 pb-90 fix p-relative" style={{ background: "#f4f9f4" }}>
                <div className="container">
                    <div className="row text-center mb-20">
                        <div className="col-lg-12">
                            <div className="section-title center-align">
                                <h5>Features</h5>
                                <h2>We Provide Best Services</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {services.map((ser, index) => (
                            <div className="col-lg-4 col-md-6" key={ser._id || index}>
                                <ServiceCard
                                    icon={ser.icon || '🌿'}
                                    photo={ser.photo}
                                    title={ser.service_name}
                                    text={ser.description}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HAPPINESS GUARANTEE SECTION */}
            <section id="graph" className="features-area pt-70 pb-50" style={{ background: 'url(website_assets/img/bg/shop-bg.png)' }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-5 col-md-12">
                            <img src="website_assets/img/bg/features-lg-img.png" alt="features-lg-img" />
                        </div>
                        <div className="col-lg-7 col-md-12">
                            <div className="section-title cta-title mb-20">
                                <h2>Your Happiness Guaranteed</h2>
                            </div>
                            <p>We ensure that our organic and fresh food products meet the highest standards to keep you healthy and happy.</p>

                            {/* Modern guarantee pills */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                                {['100% Organic', 'No Pesticides', 'Fresh Daily', 'Eco Packaged', 'Doorstep Delivery'].map(tag => (
                                    <span key={tag} style={{
                                        background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
                                        color: '#2e7d32', borderRadius: '25px',
                                        padding: '8px 18px', fontSize: '13px', fontWeight: '700',
                                        border: '1px solid #a5d6a7',
                                    }}>✓ {tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL SECTION */}
            <section className="testimonial-area pt-120 pb-120" style={{ background: '#fff' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title center-align mb-50 text-center">
                                <h5>Testimonial</h5>
                                <h2>What Our Clients Say About Us</h2>
                            </div>
                        </div>
                        <div className="col-lg-12">
                            <Swiper
                                modules={[Autoplay, Pagination]}
                                spaceBetween={30}
                                slidesPerView={1}
                                autoplay={{ delay: 4000, disableOnInteraction: false }}
                                pagination={{ clickable: true }}
                                breakpoints={{
                                    768: { slidesPerView: 1 },
                                    992: { slidesPerView: 2 }
                                }}
                                className="testimonial-active"
                            >
                                {testimonials.map((testimonial, index) => (
                                    <SwiperSlide key={testimonial._id || index} style={{ paddingBottom: '40px' }}>
                                        <TestimonialCard testimonial={testimonial} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
