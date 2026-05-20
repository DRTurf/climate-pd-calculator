export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Climate-Adjusted PD Calculator — <strong>this_0ne</strong> Methodology
      </p>
      <p style={{ marginTop: '0.3rem' }}>
        Source: <a href="https://www.unepfi.org/" target="_blank" rel="noreferrer">UNEP FI</a> Probit Framework
        &nbsp;|&nbsp; <a href="https://www.crisil.com/en/home/our-businesses/ratings/criteria.html" target="_blank" rel="noreferrer">CRISIL</a> Rating Criteria
        &nbsp;|&nbsp; Merton (1974)
      </p>
    </footer>
  );
}
