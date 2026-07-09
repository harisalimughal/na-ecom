import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import blogData from "./blogData";
import Marquee from "../Common/Marquee";

const Courses = () => {
  return (
    <section
      id="courses"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <SectionTitle
          title="Our Latest Courses"
          paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
          center
        />
      </div>

      <div className="mt-12">
        <Marquee speed={34} className="gap-6 sm:gap-8">
          {blogData.map((blog) => (
            <div key={blog.id} className="w-[300px] shrink-0 sm:w-[380px] lg:w-[420px]">
              <SingleBlog blog={blog} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Courses;
