import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Breadcrumb from './BreadCrumb';
import axios from 'axios';

// ─── DUMMY DATA ───────────────────────────────────────────────────────────────

const DUMMY_BLOGS = [
    {
        _id: 'b1',
        heading: '10 Benefits of Eating Organic Vegetables Every Day',
        description: 'Switching to organic vegetables can dramatically improve your health. From higher nutrient content to reduced toxin exposure, discover exactly why going organic matters for every member of your family. Learn about the science-backed benefits that make organic food worth every rupee.',
        author: 'Dr. Meera Joshi',
        date: '15 May 2025',
        emoji: '🥗',
        tag: 'Health & Nutrition',
    },
    {
        _id: 'b2',
        heading: 'Farm to Table: How We Ensure Absolutely Zero Chemicals',
        description: 'Our farming philosophy is built entirely around soil health and biodiversity. Learn how we use natural composting techniques, seasonal crop rotation, and biological pest control systems to grow the safest, most nutritious organic produce available on the market today.',
        author: 'Ramesh Kulkarni',
        date: '02 May 2025',
        emoji: '🌿',
        tag: 'Farming Practices',
    },
    {
        _id: 'b3',
        heading: 'Seasonal Eating: Why Nature\'s Calendar Matters for Your Body',
        description: 'Eating seasonally connects you deeply with nature\'s rhythms and provides your body with exactly the nutrients it needs at the right time of year. Explore our seasonal produce guide and discover how to eat smarter, fresher, and more sustainably throughout the year.',
        author: 'Sunita Pillai',
        date: '20 Apr 2025',
        emoji: '🍂',
        tag: 'Lifestyle',
    },
    {
        _id: 'b4',
        heading: 'Sustainable Packaging: Our Full Commitment to the Planet',
        description: 'We recently made the switch to 100% biodegradable and compostable packaging across all our deliveries. Discover the journey behind our zero-waste operations initiative and how every single order you place actively contributes to a cleaner, greener planet for future generations.',
        author: 'Aditya Nair',
        date: '10 Apr 2025',
        emoji: '♻️',
        tag: 'Sustainability',
    },
    {
        _id: 'b5',
        heading: 'Top 5 Superfoods You Can Grow in Your Own Garden at Home',
        description: 'You don\'t need acres of farmland to eat healthy. We show you the top 5 nutrient-dense superfoods that are surprisingly easy to grow in containers, raised beds, or even a sunny balcony — along with our expert growing tips to get you started this weekend.',
        author: 'Kavya Reddy',
        date: '28 Mar 2025',
        emoji: '🌻',
        tag: 'Gardening Tips',
    },
    {
        _id: 'b6',
        heading: 'The Truth About Food Labels: What Organic Really Means',
        description: 'The supermarket shelves are full of "natural", "fresh", and "green" labels — but what does certified organic actually guarantee? We break down the strict certification standards we follow, what inspectors look for, and how you can identify genuinely organic produce.',
        author: 'Dr. Meera Joshi',
        date: '15 Mar 2025',
        emoji: '🏷️',
        tag: 'Consumer Guide',
    },
];

const TAG_COLORS = {
    'Health & Nutrition': { bg: '#e8f5e9', color: '#2e7d32' },
    'Farming Practices':  { bg: '#e3f2fd', color: '#1565c0' },
    'Lifestyle':          { bg: '#fff3e0', color: '#e65100' },
    'Sustainability':     { bg: '#f3e5f5', color: '#6a1b9a' },
    'Gardening Tips':     { bg: '#fffde7', color: '#f57f17' },
    'Consumer Guide':     { bg: '#fce4ec', color: '#880e4f' },
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function Blog() {
    const [blogs, setBlogs]       = useState(DUMMY_BLOGS);
    const [loading, setLoading]   = useState(false);
    const [activeTag, setActiveTag] = useState('All');

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/blog');
                const apiBlogs = Array.isArray(res.data) ? res.data : res.data.blogs || [];
                if (apiBlogs.length > 0) setBlogs(apiBlogs);
            } catch (error) {
                console.warn("Backend unavailable, showing demo blog posts.");
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
    }, []);

    const allTags = ['All', ...new Set(DUMMY_BLOGS.map(b => b.tag).filter(Boolean))];

    const displayed = activeTag === 'All'
        ? blogs
        : blogs.filter(b => b.tag === activeTag);

    // ── Blog Card ──────────────────────────────────────────────────────────────
    const BlogCard = ({ item }) => {
        const tagStyle = TAG_COLORS[item.tag] || { bg: '#e8f5e9', color: '#2e7d32' };
        return (
            <div style={{
                background: '#fff',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(76,175,80,0.09)',
                border: '1px solid #e8f5e9',
                marginBottom: '36px',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(76,175,80,0.18)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(76,175,80,0.09)'; }}
            >
                {/* Image / Emoji Hero */}
                <div style={{
                    height: '240px',
                    background: 'linear-gradient(135deg, #1a3c1a 0%, #2e7d32 60%, #66bb6a 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '88px', position: 'relative', flexShrink: 0,
                }}>
                    {item.photo
                        ? <img src={`/uploads/${item.photo}`} alt={item.heading} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                        : <span style={{ filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.3))' }}>{item.emoji || '📰'}</span>
                    }

                    {/* Tag badge */}
                    {item.tag && (
                        <div style={{
                            position: 'absolute', top: '16px', left: '16px',
                            background: tagStyle.bg, color: tagStyle.color,
                            borderRadius: '20px', padding: '5px 14px',
                            fontSize: '12px', fontWeight: '700',
                        }}>
                            {item.tag}
                        </div>
                    )}

                    {/* Date badge */}
                    <div style={{
                        position: 'absolute', bottom: '16px', right: '16px',
                        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
                        color: '#fff', borderRadius: '20px',
                        padding: '5px 14px', fontSize: '12px', fontWeight: '600',
                    }}>
                        📅 {item.date || 'Recent'}
                    </div>
                </div>

                {/* Content */}
                <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Author */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                        <div style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            background: 'linear-gradient(135deg, #4CAF50, #2e7d32)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontSize: '13px', fontWeight: '700', flexShrink: 0,
                        }}>
                            {(item.author || 'A').charAt(0)}
                        </div>
                        <span style={{ fontSize: '13px', color: '#888' }}>
                            by <strong style={{ color: '#4CAF50' }}>{item.author || 'AgroFarms Team'}</strong>
                        </span>
                    </div>

                    <h4 style={{
                        fontSize: '19px', fontWeight: '700', color: '#1a3c1a',
                        lineHeight: '1.4', marginBottom: '12px',
                    }}>
                        {item.heading}
                    </h4>

                    <p style={{
                        fontSize: '14px', color: '#666', lineHeight: '1.8',
                        marginBottom: '20px', flex: 1,
                    }}>
                        {item.description.length > 150
                            ? item.description.substring(0, 150) + '...'
                            : item.description
                        }
                    </p>

                    {/* Read more link */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                        <a href="/blog" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            background: 'linear-gradient(135deg, #4CAF50, #2e7d32)',
                            color: '#fff', borderRadius: '25px',
                            padding: '10px 22px', fontSize: '13px', fontWeight: '700',
                            textDecoration: 'none', transition: 'opacity 0.2s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                        >
                            Read Article <span>→</span>
                        </a>
                        <span style={{ fontSize: '12px', color: '#bbb' }}>
                            ~{Math.ceil(item.description.split(' ').length / 200)} min read
                        </span>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <Breadcrumb head="Blog" sub="Our Blogs" />

            <section className="inner-blog pt-120 pb-120">
                <div className="container">
                    <div className="row">
                        {/* ── Main Blog Column ── */}
                        <div className="col-lg-8">

                            {/* Tag Filter Pills */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '40px' }}>
                                {allTags.map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => setActiveTag(tag)}
                                        style={{
                                            background: activeTag === tag
                                                ? 'linear-gradient(135deg, #4CAF50, #2e7d32)'
                                                : '#f4f9f4',
                                            color: activeTag === tag ? '#fff' : '#4CAF50',
                                            border: `2px solid ${activeTag === tag ? '#4CAF50' : '#c8e6c9'}`,
                                            borderRadius: '25px', padding: '8px 20px',
                                            fontSize: '13px', fontWeight: '700',
                                            cursor: 'pointer', transition: 'all 0.25s ease',
                                        }}
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>

                            {loading ? (
                                <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
                                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                                    Loading blogs...
                                </div>
                            ) : displayed.length > 0 ? (
                                displayed.map((item, index) => (
                                    <BlogCard key={item._id || index} item={item} />
                                ))
                            ) : (
                                <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
                                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
                                    No posts found in this category.
                                </div>
                            )}
                        </div>

                        {/* ── Sidebar ── */}
                        <div className="col-lg-4">
                            {/* About Widget */}
                            <div style={{
                                background: '#fff', borderRadius: '20px', padding: '28px',
                                boxShadow: '0 4px 20px rgba(76,175,80,0.09)',
                                border: '1px solid #e8f5e9', marginBottom: '30px',
                            }}>
                                <h5 style={{ fontSize: '18px', fontWeight: '700', color: '#1a3c1a', marginBottom: '16px', paddingBottom: '12px', borderBottom: '2px solid #e8f5e9' }}>
                                    🌱 About Our Blog
                                </h5>
                                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
                                    Welcome to the AgroFarms blog — your go-to resource for organic farming tips, healthy eating guides, sustainability news, and farm stories straight from our fields to your screen.
                                </p>
                            </div>

                            {/* Categories Widget */}
                            <div style={{
                                background: '#fff', borderRadius: '20px', padding: '28px',
                                boxShadow: '0 4px 20px rgba(76,175,80,0.09)',
                                border: '1px solid #e8f5e9', marginBottom: '30px',
                            }}>
                                <h5 style={{ fontSize: '18px', fontWeight: '700', color: '#1a3c1a', marginBottom: '16px', paddingBottom: '12px', borderBottom: '2px solid #e8f5e9' }}>
                                    📂 Categories
                                </h5>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {Object.entries(TAG_COLORS).map(([tag, style]) => (
                                        <li key={tag} style={{ marginBottom: '10px' }}>
                                            <button
                                                onClick={() => setActiveTag(tag)}
                                                style={{
                                                    width: '100%', textAlign: 'left',
                                                    background: activeTag === tag ? style.bg : 'transparent',
                                                    color: style.color, border: 'none',
                                                    borderRadius: '10px', padding: '10px 14px',
                                                    fontSize: '14px', fontWeight: '600',
                                                    cursor: 'pointer', transition: 'background 0.2s',
                                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                }}
                                                onMouseEnter={e => e.currentTarget.style.background = style.bg}
                                                onMouseLeave={e => { if (activeTag !== tag) e.currentTarget.style.background = 'transparent'; }}
                                            >
                                                {tag}
                                                <span style={{
                                                    background: style.bg, color: style.color,
                                                    borderRadius: '12px', padding: '2px 10px', fontSize: '12px',
                                                }}>
                                                    {DUMMY_BLOGS.filter(b => b.tag === tag).length}
                                                </span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Recent Posts Widget */}
                            <div style={{
                                background: '#fff', borderRadius: '20px', padding: '28px',
                                boxShadow: '0 4px 20px rgba(76,175,80,0.09)',
                                border: '1px solid #e8f5e9',
                            }}>
                                <h5 style={{ fontSize: '18px', fontWeight: '700', color: '#1a3c1a', marginBottom: '16px', paddingBottom: '12px', borderBottom: '2px solid #e8f5e9' }}>
                                    🕐 Recent Posts
                                </h5>
                                {DUMMY_BLOGS.slice(0, 4).map((post, i) => (
                                    <div key={i} style={{
                                        display: 'flex', gap: '12px', marginBottom: '16px',
                                        paddingBottom: '16px',
                                        borderBottom: i < 3 ? '1px solid #f0f9f0' : 'none',
                                    }}>
                                        <div style={{
                                            width: '52px', height: '52px', flexShrink: 0,
                                            background: 'linear-gradient(135deg, #1a3c1a, #4CAF50)',
                                            borderRadius: '12px',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '24px',
                                        }}>
                                            {post.emoji}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '13px', fontWeight: '600', color: '#1a3c1a', margin: '0 0 4px 0', lineHeight: '1.4' }}>
                                                {post.heading.substring(0, 50)}...
                                            </p>
                                            <span style={{ fontSize: '12px', color: '#4CAF50' }}>{post.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}