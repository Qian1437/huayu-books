// client/src/components/ServicesSection.jsx
export default function ServicesSection() {
  return (
    <section id="services" className="section">
      <h2 className="section-title">Our Services</h2>
      <div className="cards">
        <div className="card">
          <div className="card-emoji">📚</div>
          <h4>Curated Books</h4>
          <p>Handpicked textbooks, storybooks, workbooks and games for all ages.</p>
        </div>
        <div className="card">
          <div className="card-emoji">🎯</div>
          <h4>Learning Guidance</h4>
          <p>Starter bundles and study tips to match your level and goals.</p>
        </div>
        <div className="card">
          <div className="card-emoji">🚚</div>
          <h4>Shipping in CH</h4>
          <p>Fast, reliable delivery across Switzerland. Simple returns.</p>
        </div>
      </div>
    </section>
  );
}
