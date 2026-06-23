import './index.css'

const BlogCard = ({blog}) => (
  <div className="blog-card">
    <img src={blog.image_url} alt={blog.title} className="blog-image" />
    <div className="blog-content">
      <h2 className="blog-title">{blog.title}</h2>
      <div className="blog-author">
        <img
          src={blog.avatar_url}
          alt={blog.author}
          className="author-avatar"
        />
        <span className="author-name">{blog.author}</span>
      </div>
      <p className="blog-topic">{blog.topic}</p>
    </div>
  </div>
)

export default BlogCard
