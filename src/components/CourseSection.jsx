import CourseCarousel from './CourseCarousel.jsx';

export default function CourseSection() {
  return (
    <section className="section course-section" id="courses-carousel">
      <div className="course-section-pattern"></div>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Courses</span>
          <h2 className="section-title">
            Choose Your <span className="gold">Path</span>
          </h2>
          <p className="section-desc">
            Explore our defence preparation programs and choose the career path
            that matches your ambition.
          </p>
        </div>
      </div>

      <CourseCarousel />
    </section>
  );
}
