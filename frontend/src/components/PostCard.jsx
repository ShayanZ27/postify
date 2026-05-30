import './PostCard.css';

export default function PostCard({ post }) {
    return (
        <div className="post-card glass">
            <div className="post-image-container">
                <img src={post.image} alt={post.caption} loading="lazy" />
            </div>
            <div className="post-content">
                <p className="post-caption">{post.caption}</p>
            </div>
        </div>
    );
}
