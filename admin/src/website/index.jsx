import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FaqItem from './faqItem';
import { NavLink } from 'react-router-dom';
import SinglePost from './singlePost';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// ─── DUMMY DATA FALLBACKS ────────────────────────────────────────────────────

const DUMMY_SETTINGS = {
    banner_small: "100% Natural & Organic",
    banner_big: "Fresh From Farm To Your Table",
    banner_desc: "We grow our produce with love, care, and sustainable farming practices. Experience the freshest organic vegetables delivered straight to your door.",
    about_heading: "About AgroFarms",
    about_subheading: "Committed to Healthy & Sustainable Living",
    about_desc: "We are a passionate team of farmers and environmentalists dedicated to bringing you the finest organic produce. Our farms span over 200 acres of chemical-free land.",
    mission: "To cultivate healthy food using eco-friendly methods, supporting both community well-being and environmental sustainability for generations to come.",
    vision: "To become the most trusted organic food brand in the country, setting benchmarks for quality, purity, and environmental stewardship.",
    desc_one: "We follow sustainable farming practices that protect soil health and promote natural crop growth.",
    desc_two: "Every vegetable is carefully monitored from seed selection to harvest for freshness and quality.",
    desc_three: "Our modern hygiene standards deliver safe, clean, and farm-fresh produce you can trust every day.",
    stat_h1: "Happy Members", stat_c1: "3,897",
    stat_h2: "Farm Acres",    stat_c2: "7,849",
    stat_h3: "Happy Clients", stat_c3: "5,687",
    stat_h4: "Tons Delivered", stat_c4: "9,874",
    mobile: "+91 98765 43210",
};

const DUMMY_PRODUCTS = [
    { _id: 'p1', Product_name: 'Fresh Tomatoes', MRPs: '60',  Actual_price: '80',  Category: 'vegetables', emoji: '🍅' },
    { _id: 'p2', Product_name: 'Organic Apples', MRPs: '150', Actual_price: '200', Category: 'fruites',    emoji: '🍎' },
    { _id: 'p3', Product_name: 'Green Spinach',  MRPs: '40',  Actual_price: '55',  Category: 'vegetables', emoji: '🥬' },
    { _id: 'p4', Product_name: 'Orange Carrots', MRPs: '50',  Actual_price: '70',  Category: 'vegetables', emoji: '🥕' },
    { _id: 'p5', Product_name: 'Sweet Mango',    MRPs: '200', Actual_price: '250', Category: 'fruites',    emoji: '🥭' },
    { _id: 'p6', Product_name: 'Broccoli',       MRPs: '80',  Actual_price: '100', Category: 'vegetables', emoji: '🥦' },
];

const DUMMY_SERVICES = [
    { _id: 's1', service_name: 'Organic Farming',      description: 'We use 100% natural and certified organic methods to grow fresh, chemical-free produce on our sustainable farms.',          icon: '🌱' },
    { _id: 's2', service_name: 'Same-Day Delivery',    description: 'Get farm-fresh produce delivered straight to your doorstep within hours of harvest, ensuring maximum freshness.',          icon: '🚚' },
    { _id: 's3', service_name: 'Quality Assurance',    description: 'Every product undergoes rigorous quality checks before packing. We guarantee freshness, cleanliness, and nutrition.',      icon: '✅' },
    { _id: 's4', service_name: 'Seasonal Harvesting',  description: 'We grow and supply produce in their natural season for the best taste, nutrition, and environmental responsibility.',       icon: '🌾' },
    { _id: 's5', service_name: 'Custom Subscription',  description: "Choose your favourite vegetables and fruits and get a personalised weekly box curated just for your family's needs.",     icon: '📦' },
];

const DUMMY_TESTIMONIALS = [
    { _id: 't1', name: 'Priya Sharma',   post: 'Home Chef',         feedback: 'AgroFarms has completely changed how I cook. The vegetables are so fresh you can taste the difference immediately. Highly recommended!',    initials: 'PS', color: '#4CAF50' },
    { _id: 't2', name: 'Rahul Verma',    post: 'Fitness Trainer',   feedback: 'As someone who is very conscious about nutrition, I trust AgroFarms completely. Their organic produce is truly top-notch and consistent.',   initials: 'RV', color: '#2196F3' },
    { _id: 't3', name: 'Anita Desai',    post: 'Restaurant Owner',  feedback: 'We source all our vegetables and fruits from AgroFarms. Our customers always appreciate the freshness of the food on their plates!',          initials: 'AD', color: '#FF9800' },
    { _id: 't4', name: 'Karan Mehta',    post: 'Regular Customer',  feedback: 'The subscription service is a game-changer. Every week my box arrives full of fresh, colourful and delicious farm produce. Love it!',        initials: 'KM', color: '#9C27B0' },
];

const DUMMY_FAQS = [
    { _id: 'f1', Question: 'Are all your products 100% organic?',              Answer: 'Yes! Every product we sell is grown on certified organic land free from synthetic pesticides and chemical fertilisers. We adhere strictly to organic farming standards.' },
    { _id: 'f2', Question: 'How do you ensure freshness during delivery?',     Answer: 'We harvest produce the same morning it is dispatched. Our cold-chain packaging maintains optimal temperature throughout transit, ensuring it reaches you garden-fresh.' },
    { _id: 'f3', Question: 'Can I customise my weekly vegetable box?',         Answer: 'Absolutely! Our flexible subscription plans let you choose exactly what goes in your box. You can swap, add, or remove items based on your family\'s weekly preferences.' },
    { _id: 'f4', Question: 'Do you offer bulk/wholesale orders for businesses?', Answer: 'Yes, we cater to restaurants, hotels, and grocery stores with special wholesale pricing and priority delivery. Contact our team to discuss your requirements.' },
];

const DUMMY_BLOGS = [
    { _id: 'b1', heading: '10 Benefits of Eating Organic Vegetables Daily',    description: 'Switching to organic vegetables can dramatically improve your health. From higher nutrient content to reduced toxin exposure, discover why going organic matters for your entire family.',    date: '15 May 2025', emoji: '🥗' },
    { _id: 'b2', heading: 'Farm to Table: How We Ensure Zero Chemicals',       description: 'Our farming philosophy is built around soil health. Learn how we use natural composting, crop rotation, and biological pest control to grow the safest produce on the market.',                date: '02 May 2025', emoji: '🌿' },
    { _id: 'b3', heading: 'Seasonal Eating: Why It Matters for Your Health',   description: "Eating seasonally connects you with nature's rhythms and provides your body with the right nutrients at the right time. Explore our seasonal produce guide for this month.",                   date: '20 Apr 2025', emoji: '🍂' },
    { _id: 'b4', heading: 'Sustainable Packaging: Our Commitment to Earth',    description: 'We recently switched to 100% biodegradable packaging for all our deliveries. Discover our journey toward zero-waste operations and how every order you place helps the planet.',              date: '10 Apr 2025', emoji: '♻️' },
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function HOME() {
    const [blogs, setBlogs]             = useState(DUMMY_BLOGS);
    const [services, setServices]       = useState(DUMMY_SERVICES);
    const [testimonials, setTestimonials] = useState(DUMMY_TESTIMONIALS);
    const [faqs, setFaqs]               = useState(DUMMY_FAQS);
    const [settings, setSettings]       = useState(DUMMY_SETTINGS);
    const [products, setProducts]       = useState(DUMMY_PRODUCTS);

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/blog');
                const apiBlogs = Array.isArray(res.data) ? res.data : res.data.blogs || [];
                if (apiBlogs.length > 0) setBlogs(apiBlogs);

                const serviceRes = await axios.get('http://localhost:5000/api/get-services');
                const apiServices = Array.isArray(serviceRes.data) ? serviceRes.data : serviceRes.data.services || [];
                if (apiServices.length > 0) setServices(apiServices);

                const testiRes = await axios.get('http://localhost:5000/api/testimonials');
                const apiTestis = testiRes.data.data || [];
                if (apiTestis.length > 0) setTestimonials(apiTestis);

                const faqRes = await axios.get('http://localhost:5000/api/faq');
                const apiFaqs = faqRes.data.faqs || [];
                if (apiFaqs.length > 0) setFaqs(apiFaqs);

                const ress = await axios.get('http://localhost:5000/api/settings');
                if (ress.data.data) setSettings({ ...DUMMY_SETTINGS, ...ress.data.data });

                const resss = await axios.get('http://localhost:5000/api/product');
                const apiProducts = resss.data.pro || [];
                if (apiProducts.length > 0) setProducts(apiProducts);

            } catch (error) {
                // MongoDB not available — dummy data already set as initial state
                console.warn("Backend unavailable, showing demo data.");
            }
        };
        fetchHomeData();
    }, []);

    const sliderStyle = {
        background: 'url(website_assets/img/slider/slider_img_bg.png) no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
    };

    const getWhatsAppLink = (productName) => {
        const number = (settings?.mobile || "").replace(/\s+/g, '');
        const message = `Hey AgroFarms, I want to know more about: ${productName}`;
        return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    };

    // ── Product Card (modern) ──────────────────────────────────────────────────
    const ProductCard = ({ product }) => (
        <div style={{
            background: '#fff',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(76,175,80,0.10)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            marginBottom: '20px',
        }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(76,175,80,0.22)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(76,175,80,0.10)'; }}
        >
            {/* Image / Emoji placeholder */}
            <div style={{
                height: '200px',
                background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '80px',
                position: 'relative',
            }}>
                {product.Photo
                    ? <img src={`/uploads/${product.Photo}`} alt={product.Product_name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                    : <span>{product.emoji || '🌿'}</span>
                }
                <div style={{
                    position: 'absolute', top: '12px', right: '12px',
                    background: '#4CAF50', color: '#fff',
                    borderRadius: '20px', padding: '4px 12px',
                    fontSize: '12px', fontWeight: '700',
                }}>
                    ORGANIC
                </div>
            </div>

            <div style={{ padding: '20px' }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '17px', color: '#1a3c1a', fontWeight: '700' }}>
                    {product.Product_name}
                </h4>
                <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#888' }}>
                    {product.Category ? `Category: ${product.Category}` : 'Fresh & Organic'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <span style={{ fontSize: '20px', fontWeight: '800', color: '#4CAF50' }}>₹{product.MRPs}</span>
                        {product.Actual_price && (
                            <span style={{ fontSize: '14px', color: '#bbb', textDecoration: 'line-through', marginLeft: '8px' }}>₹{product.Actual_price}</span>
                        )}
                    </div>
                    <a
                        href={getWhatsAppLink(product.Product_name)}
                        target="_blank" rel="noreferrer"
                        style={{
                            background: 'linear-gradient(135deg, #4CAF50, #2e7d32)',
                            color: '#fff', border: 'none',
                            borderRadius: '25px', padding: '8px 18px',
                            fontSize: '13px', fontWeight: '600',
                            textDecoration: 'none', cursor: 'pointer',
                            transition: 'opacity 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                    >
                        Buy Now
                    </a>
                </div>
            </div>
        </div>
    );

    // ── Counter Box ────────────────────────────────────────────────────────────
    const CounterBox = ({ iconsrc, title, count }) => (
        <div className="single-counter mt-40 mb-30">
            <div className="counter p-relative">
                <div className="icon"><img src={iconsrc} alt="icon" /></div>
                <div className="text">
                    <strong>{title}</strong>
                    <span className="count">{count}</span>
                </div>
            </div>
        </div>
    );

    // ── Service Box (modern) ───────────────────────────────────────────────────
    const ServiceBox = ({ icon, photo, title, text }) => (
        <div style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '32px 24px',
            marginBottom: '24px',
            boxShadow: '0 4px 20px rgba(76,175,80,0.08)',
            border: '1px solid #e8f5e9',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'default',
        }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(76,175,80,0.18)'; e.currentTarget.style.borderColor = '#4CAF50'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(76,175,80,0.08)'; e.currentTarget.style.borderColor = '#e8f5e9'; }}
        >
            <div style={{
                width: '64px', height: '64px',
                background: 'linear-gradient(135deg, #4CAF50, #81C784)',
                borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '30px', marginBottom: '18px',
                boxShadow: '0 4px 12px rgba(76,175,80,0.3)',
            }}>
                {photo
                    ? <img src={photo.includes('http') ? photo : `/uploads/${photo}`} alt={title} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                    : icon
                }
            </div>
            <h5 style={{ fontSize: '18px', fontWeight: '700', color: '#1a3c1a', marginBottom: '10px' }}>{title}</h5>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.7', margin: 0 }}>
                {typeof text === 'string' ? text.substring(0, 120) + (text.length > 120 ? '...' : '') : text}
            </p>
        </div>
    );

    // ── Testimonial Card (modern) ──────────────────────────────────────────────
    const TestimonialItem = ({ testimonial }) => (
        <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: '32px',
            boxShadow: '0 6px 28px rgba(76,175,80,0.10)',
            border: '1px solid #f0f9f0',
            position: 'relative',
            margin: '8px 4px 24px',
        }}>
            {/* Quote mark */}
            <div style={{
                position: 'absolute', top: '20px', right: '24px',
                fontSize: '64px', color: '#e8f5e9', lineHeight: 1, fontFamily: 'Georgia, serif',
            }}>"</div>

            <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
                "{testimonial.feedback || testimonial.description}"
            </p>

            {/* Stars */}
            <div style={{ marginBottom: '16px' }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: '#FFC107', fontSize: '16px' }}>★</span>)}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {testimonial.photo
                    ? <img src={`/uploads/${testimonial.photo}`} alt={testimonial.name} style={{ width: '52px', height: '52px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #4CAF50' }} />
                    : (
                        <div style={{
                            width: '52px', height: '52px', borderRadius: '50%',
                            background: testimonial.color || 'linear-gradient(135deg, #4CAF50, #2e7d32)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: '700', fontSize: '18px',
                            border: '3px solid #e8f5e9',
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

    // ── Blog Card (modern) ─────────────────────────────────────────────────────
    const BlogCard = ({ post }) => (
        <div style={{
            background: '#fff',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(76,175,80,0.08)',
            border: '1px solid #e8f5e9',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            height: '100%',
        }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(76,175,80,0.18)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(76,175,80,0.08)'; }}
        >
            {/* Blog image / emoji */}
            <div style={{
                height: '200px',
                background: 'linear-gradient(135deg, #1a3c1a 0%, #2e7d32 50%, #4CAF50 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '72px', position: 'relative',
            }}>
                {post.photo || post.image
                    ? <img src={post.photo ? `/uploads/${post.photo}` : post.image} alt={post.heading || post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                    : <span>{post.emoji || '📰'}</span>
                }
                <div style={{
                    position: 'absolute', bottom: '12px', left: '14px',
                    background: 'rgba(76,175,80,0.9)',
                    color: '#fff', borderRadius: '20px',
                    padding: '4px 14px', fontSize: '12px', fontWeight: '600',
                }}>
                    {post.date}
                </div>
            </div>

            <div style={{ padding: '22px' }}>
                <h5 style={{ fontSize: '16px', fontWeight: '700', color: '#1a3c1a', marginBottom: '10px', lineHeight: '1.4' }}>
                    {post.heading || post.title}
                </h5>
                <p style={{ fontSize: '13px', color: '#777', lineHeight: '1.7', marginBottom: '16px' }}>
                    {(() => {
                        const txt = post.description || post.excerpt || '';
                        return txt.length > 100 ? txt.substring(0, 100) + '...' : txt;
                    })()}
                </p>
                <a href={`/blog`} style={{
                    color: '#4CAF50', fontWeight: '700', fontSize: '13px',
                    textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px',
                }}>
                    Read More <span>→</span>
                </a>
            </div>
        </div>
    );

    // ── FAQ Section ────────────────────────────────────────────────────────────
    const faqBackgroundStyle = {
        background: 'url(website_assets/img/bg/faq-bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
    };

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
                                <SwiperSlide key={testimonial._id || index}>
                                    <TestimonialItem testimonial={testimonial} />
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
            {/* HERO SLIDER */}
            <section id="home" className="slider-area slider-four fix p-relative">
                <div className="single-slider slider-bg d-flex align-items-center" style={sliderStyle}>
                    <div className="container">
                        <div className="row justify-content-center pt-50">
                            <div className="col-lg-10">
                                <div className="slider-content s-slider-content">
                                    <h5>{settings?.banner_small}</h5>
                                    <h2>{settings?.banner_big}</h2>
                                    <p>{settings?.banner_desc}</p>
                                    <div className="slider-btn mt-30">
                                        <NavLink to="/services" className="btn ss-btn mr-15">Read More</NavLink>
                                        <NavLink to="/contact" className="btn ss-btn active">Contact Us</NavLink>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION */}
            <section id="about2" className="about-area about-p pt-120 pb-90 p-relative">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12 pr-30">
                            <div className="s-about-img p-relative">
                                <img src={"website_assets/img/features/about_img.png"} alt="About Us" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <div className="about-content s-about-content">
                                <div className="about-title second-title pb-25">
                                    <h5>{settings?.about_heading}</h5>
                                    <h2>{settings?.about_subheading}</h2>
                                </div>
                                <p>{settings?.about_desc}</p>
                                <div className="about-content3 mt-30">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="box">
                                                <img src="website_assets/img/features/organic-food.png" alt="Mission" />
                                                <h5>Our Mission</h5>
                                                <p>{settings?.mission}</p>
                                                <a href="/about"><i className="fal fa-angle-double-right"></i> Read More</a>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="box">
                                                <img src="website_assets/img/features/awward-icon.png" alt="Vision" />
                                                <h5>Our Vision</h5>
                                                <p>{settings?.vision}</p>
                                                <a href="/about"><i className="fal fa-angle-double-right"></i> Read More</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Counter Row */}
                    <div className="row">
                        <div className="col-lg-3 col-sm-6">
                            <CounterBox iconsrc="website_assets/img/icon/tm-icon01.png" title={settings?.stat_h1} count={settings?.stat_c1 || "3,897"} />
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <CounterBox iconsrc="website_assets/img/icon/tm-icon02.png" title={settings?.stat_h2} count={settings?.stat_c2 || "7,849"} />
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <CounterBox iconsrc="website_assets/img/icon/tm-icon03.png" title={settings?.stat_h3} count={settings?.stat_c3 || "5,687"} />
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <CounterBox iconsrc="website_assets/img/icon/tm-icon04.png" title={settings?.stat_h4} count={settings?.stat_c4 || "9,874"} />
                        </div>
                    </div>
                </div>
            </section>

            {/* DYNAMIC SERVICES */}
            <section id="services2" className="services-area2 pt-120 pb-90" style={{ background: "#f4f9f4" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center mb-20">
                            <div className="section-title center-align">
                                <h5>Features</h5>
                                <h2>We Provide Best Services</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {services.slice(0, 6).map((ser) => (
                            <div className="col-lg-4 col-md-6" key={ser._id}>
                                <ServiceBox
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

            {/* WATCH US SECTION */}
            <section id="about" className="about-area about-p pt-120 pb-90 p-relative">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12 pr-30">
                            <div className="s-about-img p-relative">
                                <img src={"website_assets/img/features/about-img2.png"} alt="Organic Farming" />
                                <a href={"https://www.youtube.com/watch?v=7e90gBu4pas"} className="popup-video">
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
                                    {settings?.desc_one && (
                                        <li>
                                            <div className="icon"><i className="fal fa-check"></i></div>
                                            <div className="text pt-10">{settings?.desc_one}</div>
                                        </li>
                                    )}
                                    {settings?.desc_two && (
                                        <li>
                                            <div className="icon"><i className="fal fa-check"></i></div>
                                            <div className="text pt-10">{settings?.desc_two}</div>
                                        </li>
                                    )}
                                    {settings?.desc_three && (
                                        <li>
                                            <div className="icon"><i className="fal fa-check"></i></div>
                                            <div className="text pt-10">{settings?.desc_three}</div>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCT SLIDER */}
            <section id="editor-choice" className="product-slider pt-120 pb-90 fix" style={{ backgroundImage: "url('website_assets/img/bg/shop-bg.png')" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title center-align mb-50 text-center">
                                <h5>Shop Now</h5>
                                <h2>Visit Our Store Of Food</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <Swiper
                                modules={[Autoplay, Pagination]}
                                spaceBetween={30}
                                slidesPerView={1}
                                autoplay={{ delay: 3500, disableOnInteraction: false }}
                                pagination={{ clickable: true }}
                                breakpoints={{
                                    768:  { slidesPerView: 2 },
                                    1200: { slidesPerView: 3 },
                                }}
                                className="pb-50"
                            >
                                {products.map((product) => (
                                    <SwiperSlide key={product._id}>
                                        <ProductCard product={product} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection />
            <TestimonialSection />

            {/* BLOG SECTION */}
            <section id="blog" className="blog-area pt-120 pb-70">
                <div className="container">
                    <div className="section-title text-center mb-50">
                        <h5>News</h5>
                        <h2>Latest News &amp; Blog</h2>
                    </div>
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={30}
                        slidesPerView={1}
                        breakpoints={{ 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }}
                        autoplay={{ delay: 5000 }}
                        pagination={{ clickable: true }}
                    >
                        {blogs.map((post) => (
                            <SwiperSlide key={post._id || post.id} style={{ paddingBottom: '40px' }}>
                                <BlogCard post={post} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </>
    );
}
