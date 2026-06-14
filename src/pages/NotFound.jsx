import { Link } from "react-router-dom";
import "../styles/global.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="content-wrapper not-found-card">
        <span className="not-found-code">404</span>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn-outline">Return to Homepage</Link>
      </div>
    </main>
  );
}
