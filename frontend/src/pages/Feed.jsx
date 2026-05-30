import { useEffect, useState } from 'react';
import client from '../api/client';
import PostCard from '../components/PostCard';
import './Feed.css';

export default function Feed() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await client.get('/get-posts');
                setPosts(response.data.data.reverse()); // latest first
            } catch (error) {
                console.error("Error fetching posts:", error);
                setError("Failed to fetch posts. If the server was sleeping, please refresh!");
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="feed-container">
            <h1 className="page-title">Your Feed</h1>
            {loading ? (
                <div className="loading-spinner">Loading amazing posts... (Might take 50s if server is waking up)</div>
            ) : error ? (
                <div className="empty-state glass" style={{color: 'var(--error-color)'}}>{error}</div>
            ) : posts.length === 0 ? (
                <div className="empty-state glass">No posts yet. Be the first to upload!</div>
            ) : (
                <div className="grid-container">
                    {posts.map(post => (
                        <PostCard key={post._id} post={post} />
                    ))}
                </div>
            )}
        </div>
    );
}
