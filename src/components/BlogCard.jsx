const BlogCard = ({ item }) => {
  return (
    <div className="blogCard">
      <div className="card hero-card p-4 h-100">
      <img src={item.imageURL} alt=""/>

      <div className="card-body">
        <div className="d-flex justify-content-between">
          <h6 className="text-danger">{item.course}</h6>
          <span className="text-white">4 min read</span>
        </div>

        <h3 className="text-light mt-3">
          {item.content}
        </h3>
      </div>
    </div>
    </div>
  )
}

export default BlogCard