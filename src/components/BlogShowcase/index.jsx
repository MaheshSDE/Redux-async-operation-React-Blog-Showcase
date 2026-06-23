import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {
  fetchBlogsRequest,
  fetchBlogsSuccess,
  fetchBlogsFailure,
} from '../../actions/blogActions'
import BlogCard from '../BlogCard'
import Loader from '../Loader'
import './index.css'

const BlogShowcase = () => {
  const dispatch = useDispatch()
  const {
    data: blogs,
    loading,
    error,
  } = useSelector(
    state => state.blogs || {data: [], loading: true, error: null},
  )

  useEffect(() => {
    const fetchBlogs = async () => {
      dispatch(fetchBlogsRequest())
      try {
        const response = await fetch('https://apis.ccbp.in/blogs')
        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }
        const data = await response.json()
        dispatch(fetchBlogsSuccess(data))
      } catch (error) {
        dispatch(fetchBlogsFailure(error.message))
      }
    }

    fetchBlogs()
  }, [dispatch])

  return (
    <div className="blog-showcase-container">
      <header className="header">
        <h1 className="main-title">React Blog Showcase</h1>
        <p className="description">Explore the latest articles on React.js</p>
      </header>
      {loading && (
        <div className="loader-container">
          <Loader />
        </div>
      )}
      {!loading && error && (
        <div className="error-message">
          Error while loading the content: {error}
        </div>
      )}
      {!loading && !error && blogs && (
        <div className="blog-list">
          {blogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  )
}

export default BlogShowcase
