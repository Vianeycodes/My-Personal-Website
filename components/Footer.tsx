import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>Vianey Jimenez</strong><p>Create more. Consume less.</p></div>
        <div className="footer-links">
          <a href="mailto:Vianeycodes@gmail.com">Email</a>
          <a href="https://linkedin.com/in/VianeyCodes" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/VianeyCodes" target="_blank" rel="noreferrer">GitHub</a>
          <Link href="/contact">Work with me</Link>
        </div>
      </div>
    </footer>
  );
}
