import styles from "./Footer.module.css";

function Footer() {
  // Function to scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // makes the scroll smooth
    });
  };

  return (
    <footer className={styles.footer}>
      {/* Back to top */}
      <div 
        className={styles.backToTop} 
        onClick={scrollToTop} // add click handler
        style={{ cursor: "pointer" }} // show pointer on hover
      >
        Back to top
      </div>

      {/* Main links */}
      <div className={styles.footerLinks}>
        <div>
          <h4>Get to Know Us</h4>
          <p>Careers</p>
          <p>Blog</p>
          <p>About Amazon</p>
          <p>Investor Relations</p>
          <p>Amazon Devices</p>
        </div>

        <div>
          <h4>Make Money with Us</h4>
          <p>Sell products on Amazon</p>
          <p>Sell on Amazon Business</p>
          <p>Become an Affiliate</p>
          <p>Advertise Your Products</p>
          <p>Self-Publish with Us</p>
        </div>

        <div>
          <h4>Amazon Payment Products</h4>
          <p>Amazon Business Card</p>
          <p>Shop with Points</p>
          <p>Reload Your Balance</p>
          <p>Amazon Currency Converter</p>
        </div>

        <div>
          <h4>Let Us Help You</h4>
          <p>Amazon and COVID-19</p>
          <p>Your Account</p>
          <p>Your Orders</p>
          <p>Shipping Rates & Policies</p>
          <p>Returns & Replacements</p>
          <p>Help</p>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.footerBottom}>
        <p>© 1996-2025, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}

export default Footer;
