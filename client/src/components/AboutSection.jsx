// client/src/components/AboutSection.jsx
export default function AboutSection() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Huayu Books</h2>
      <p className="section-lead">
        We curate culturally relevant Chinese learning materials for immigrant families
        and learners in Switzerland. Our mission is to make Chinese learning accessible,
        engaging, and community-driven.
      </p>

      <div className="section-grid">
        <div>
          <h3>Why Chinese?</h3>
          <p>
            Chinese connects families and cultures. We offer level-appropriate books,
            graded readers, and activity workbooks to support real progress.
          </p>
        </div>
        <div>
          <h3>Our Values</h3>
          <p>
            Quality curation, fair pricing, and learner-centered design. We listen to
            parents and teachers and keep iterating.
          </p>
        </div>
      </div>
    </section>
  );
}
