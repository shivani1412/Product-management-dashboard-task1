export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <nav className="d-flex">
              <ul className="m-0 p-0">
                <li><a href="#">Home</a></li>
                <li><a href="#">Company</a></li>
                <li><a href="#">Portfolio</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </nav>
          </div>
          <div className="col-md-6">
            <p className="copyright d-flex justify-content-end">
              &copy; 2023 Design by&nbsp;
              <a href="https://front-end-designer.netlify.app/">Front-End-Designer</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
