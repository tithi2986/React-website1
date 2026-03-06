import blogData from "../blogData"
import BlogCard from "./BlogCard"
import Heading from "./Heading"

const Blog = () => {
  return (
    <section className="margin-top" id="blog">
      <div className="container">

        <div className="text-center mb-5">
          <Heading subtitle="VISIT MY BLOG AND KEEP YOUR FEEDBACK" title="My Blog" />
        </div>

        <div className="row g-4">
          {blogData.map((item) => (
            <div className="col-lg-4 col-md-6 col-sm-6 col-12" key={item.id} >
              <BlogCard item={item} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Blog