function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <strong>Blue Lock Camp</strong>
      <p>Learn through entertain.</p>
      <small>© {year} — All Rights Reserved</small>
    </footer>
  );
}

export default Footer;
