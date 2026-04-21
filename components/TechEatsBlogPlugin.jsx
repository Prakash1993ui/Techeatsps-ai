import React, { useState } from 'react';

const TechEatsBlogPlugin = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const blogPosts = [
        { title: 'Post 1', category: 'Tech', content: 'Content for post 1...' },
        { title: 'Post 2', category: 'Health', content: 'Content for post 2...' },
        { title: 'Post 3', category: 'Tech', content: 'Content for post 3...' },
        // Add more posts as needed
    ];

    const categories = [...new Set(blogPosts.map(post => post.category)), 'All'];

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div>
            <h1>Blog Posts</h1>
            <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map((category, index) => (
                    <option key={index} value={category}>{category}</option>
                ))}
            </select>
            <ul>
                {filteredPosts.map((post, index) => (
                    <li key={index}>
                        <h2>{post.title}</h2>
                        <p>{post.content}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TechEatsBlogPlugin;