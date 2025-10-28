// client/src/components/SiteFooter.jsx
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-cols">
        <div>
          <h4>Huayu Books</h4>
          <p>Culturally relevant Chinese learning materials for families in Switzerland.</p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            <li>Textbooks</li><li>Storybooks</li><li>Workbooks</li><li>Games</li>
          </ul>
        </div>
        <div>
          <h4>Service</h4>
          <ul>
            <li>Guidance</li><li>Shipping</li><li>Returns</li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li>Imprint</li><li>Privacy</li><li>Terms</li>
          </ul>
        </div>
      </div>
      <div className="footer-copy">© {new Date().getFullYear()} Huayu Books. All rights reserved.</div>
    </footer>
  );
}
