import FaqItem from './faqItem';
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Breadcrumb from './BreadCrumb';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import axios from 'axios';

import "swiper/css";
import "swiper/css/pagination";

// ─── DUMMY DATA ───────────────────────────────────────────────────────────────

const DUMMY_FAQS = [
    { _id: 'f1', Question: 'Are all your products 100% organic?',                Answer: 'Yes! Every product we sell is grown on certified organic land, completely free from synthetic pesticides and chemical fertilisers. We adhere strictly to organic farming standards and get our certifications renewed annually.' },
    { _id: 'f2', Question: 'How do you ensure freshness during delivery?',       Answer: 'We harvest produce the same morning it is dispatched. Our eco-friendly cold-chain packaging maintains optimal temperature throughout transit so every product reaches you garden-fresh, just like straight from the farm.' },
    { _id: 'f3', Question: 'Can I customise my weekly vegetable box?',           Answer: 'Absolutely! Our flexible subscription plans let you choose exactly what goes in your weekly box. You can swap, add, or remove any items based on your family\'s preferences at any time with zero hassle.' },
    { _id: 'f4', Question: 'Do you cater to bulk/wholesale orders for businesses?', Answer: 'Yes! We happily work with restaurants, hotels, grocery stores, and corporate cafeterias with special wholesale pricing, priority scheduling, and dedicated account managers. Contact our team to get a custom quote.' },
];

const DUMMY_TESTIMONIALS = [
    { _id: 't1', name: 'Priya Sharma',  post: 'Home Chef',         feedback: 'AgroFarms has completely transformed how I cook. The vegetables are so fresh you can truly taste the difference. It\'s now my go-to for all organic produce!',     initials: 'PS', color: '#4CAF50' },
    { _id: 't2', name: 'Rahul Verma',   post: 'Fitness Trainer',   feedback: 'As someone deeply conscious of nutrition, I trust AgroFarms completely. The produce is consistently high quality, fresh, and makes a real difference to my meals.',       initials: 'RV', color: '#2196F3' },
    { _id: 't3', name: 'Anita Desai',   post: 'Restaurant Owner',  feedback: 'We source all our vegetables from AgroFarms and the difference in our dishes is remarkable. Our customers regularly compliment the freshness and taste of the food.',       initials: 'AD', color: '#FF9800' },
    { _id: 't4', name: 'Karan Mehta',   post: 'Regular Customer',  feedback: 'The weekly subscription box is fantastic! Every week my delivery arrives on time, packed with beautifully fresh and colourful produce. Wouldn\'t switch for anything!',   initials: 'KM', color: '#9C27B0' },
];

const DUMMY_ABOUT = {
    line1: "We follow sustainable farming practices that protect soil health, conserve water, and promote natural crop growth without harmful chemicals or pesticides.",
    line2: "Every vegetable is carefully monitored from seed selection to harvest, ensuring freshness, maximum nutrition, and consistent quality throughout.",
    line3: "Our modern processing and strict hygiene standards help deliver safe, clean, and farm-fresh produce that you can trust every single day.",
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function About() {
    const [faqs, setFaqs]               = useState(DUMMY_FAQS);
    const [testimonials, setTestimonials] = useState(DUMMY_TESTIMONIALS);
    const [aboutContent, setAboutContent] = useState(DUMMY_ABOUT);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const faqRes = await axios.get('http://localhost:5000/api/faq');
                const apiFaqs = faqRes.data.faqs || [];
                if (apiFaqs.length > 0) setFaqs(apiFaqs);

                const testiRes = await axios.get('http://localhost:5000/api/testimonials');
                const apiTestis = testiRes.data.data || [];
                if (apiTestis.length > 0) setTestimonials(apiTestis);

                const settingsRes = await axios.get('http://localhost:5000/api/settings');
                if (settingsRes.data?.data) {
                    setAboutContent({
                        line1: settingsRes.data.data.desc_one  || DUMMY_ABOUT.line1,
                        line2: settingsRes.data.data.desc_two  || DUMMY_ABOUT.line2,
                        line3: settingsRes.data.data.desc_three || DUMMY_ABOUT.line3,
                    });
                }
            } catch (error) {
                console.warn("Backend unavailable, showing demo data.");
            }
        };
        fetchData();
    }, []);

    const faqBackgroundStyle = {
        background: 'url(website_assets/img/bg/faq-bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
    };

    // ── About Section ──────────────────────────────────────────────────────────
    const AboutSection = () => (
        <section id="about" className="about-area about-p pt-120 pb-90 p-relative">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12 col-sm-12 pr-30">
                        <div className="s-about-img p-relative">
                            <img src="website_assets/img/features/about-img2.png" alt="Organic Farming" />
                            <a href="https://www.youtube.com/watch?v=7e90gBu4pas" className="popup-video">
                                <img src="website_assets/img/features/vplay.png" alt="Play Video" />
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12">
                        <div className="about-content s-about-content">
                            <div className="about-title second-atitle">
                                <h5>Watch Us</h5>
                                <h2>How We Care &amp; Grow Our Organic Vegetables</h2>
                            </div>
                            <ul className="ab-ul">
                                <li>
                                    <div className="icon"><i className="fal fa-check"></i></div>
                                    <div className="text pt-10">{aboutContent.line1}</div>
                                </li>
                                <li>
                                    <div className="icon"><i className="fal fa-check"></i></div>
                                    <div className="text pt-10">{aboutContent.line2}</div>
                                </li>
                                <li>
                                    <div className="icon"><i className="fal fa-check"></i></div>
                                    <div className="text pt-10">{aboutContent.line3}</div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Team / Values cards */}
                <div className="row mt-60">
                    {[
                        { emoji: '🌱', title: 'Sustainable Farming',     text: 'We use eco-friendly, certified organic methods across all 200+ acres of our farmland, protecting the soil and ecosystem.' },
                        { emoji: '🤝', title: 'Community First',          text: 'We work directly with local farmers, paying fair wages and investing in rural community development programmes.' },
                        { emoji: '💚', title: 'Zero Chemicals Pledge',    text: 'Our strict no-pesticide, no-synthetic-fertiliser policy guarantees that every product leaving our farm is 100% natural.' },
                    ].map((val, i) => (
                        <div className="col-lg-4 col-md-6" key={i}>
                            <div style={{
                                background: '#fff',
                                borderRadius: '20px',
                                padding: '32px 26px',
                                marginBottom: '28px',
                                boxShadow: '0 4px 24px rgba(76,175,80,0.09)',
                                border: '1px solid #e8f5e9',
                                textAlign: 'center',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(76,175,80,0.18)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(76,175,80,0.09)'; }}
                            >
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>{val.emoji}</div>
                                <h5 style={{ fontSize: '18px', fontWeight: '700', color: '#1a3c1a', marginBottom: '10px' }}>{val.title}</h5>
                                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', margin: 0 }}>{val.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );

    // ── FAQ Section ────────────────────────────────────────────────────────────
    const FAQSection = () => (
        <section id="faq" className="faq-area pt-120 pb-100" style={faqBackgroundStyle}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-8">
                        <div className="about-title second-atitle mb-30">
                            <h5>FAQ</h5>
                            <h2>Frequently Asked Questions</h2>
                        </div>
                        <div className="faq-wrap">
                            <div className="accordion">
                                {faqs.map((faq, index) => (
                                    <FaqItem
                                        key={faq._id || index}
                                        id={index === 0 ? "One" : index === 1 ? "Two" : index === 2 ? "Three" : "Four"}
                                        title={faq.Question}
                                        isExpanded={index === 0}
                                        initialShow={index === 0}
                                        content={faq.Answer}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-4"></div>
                </div>
            </div>
        </section>
    );

    // ── Testimonial Card ───────────────────────────────────────────────────────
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
            <div style={{
                position: 'absolute', top: '16px', right: '22px',
                fontSize: '72px', color: '#e8f5e9',
                lineHeight: 1, fontFamily: 'Georgia, serif', userSelect: 'none',
            }}>"</div>

            <div style={{ marginBottom: '14px' }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: '#FFC107', fontSize: '17px' }}>★</span>)}
            </div>

            <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.85', fontStyle: 'italic', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
                "{testimonial.feedback || testimonial.description}"
            </p>

            <div style={{ height: '1px', background: '#e8f5e9', marginBottom: '20px' }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {testimonial.photo
                    ? <img src={`/uploads/${testimonial.photo}`} alt={testimonial.name} style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #4CAF50' }} />
                    : (
                        <div style={{
                            width: '54px', height: '54px', borderRadius: '50%',
                            background: testimonial.color || '#4CAF50',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: '800', fontSize: '20px', flexShrink: 0,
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

    // ── Testimonial Section ────────────────────────────────────────────────────
    const TestimonialSection = () => (
        <section className="testimonial-area pt-120 pb-120" style={{ background: '#f4f9f4' }}>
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
    );

    return (
        <>
            <Breadcrumb head="About" sub="About us" />
            <AboutSection />
            <FAQSection />
            <TestimonialSection />
        </>
    );
}