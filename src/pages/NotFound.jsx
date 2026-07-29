import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page empty-state">
      <div className="empty-icon">404</div>
      <h1>Page Not Found</h1>
      <p>Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );
}
