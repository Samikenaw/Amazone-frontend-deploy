import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import Flag from "../../assets/Images/Flag.svg";

import SearchIcon from "@mui/icons-material/Search";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";

import { useCart } from "../../utils/CartContext";
import { useAuth } from "../../utils/AuthContext";

function Header() {
  const { cart } = useCart();
  const { user, role, signOutUser } = useAuth(); // ✅ role added

  const cartCount = cart.length;

  return (
    <div className={styles["header-wrapper"]}>
      {/* ===== TOP HEADER ===== */}
      <header className={styles.header}>
        {/* LEFT */}
        <div className={styles["header__left"]}>
          <Link to="/" className={styles["header__logo"]}>
            amazon
          </Link>

          <div className={styles["header__location"]}>
            <span className={styles.small}>Deliver to</span>
            <span className={styles.bold}>Ethiopia</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className={styles["header__search"]}>
          <select>
            <option>All Category</option>

            <optgroup label="Shop by Category">
              <option>Arts & Crafts</option>
              <option>Automotive</option>
              <option>Baby</option>
              <option>Beauty & Personal Care</option>
              <option>Books</option>
              <option>Computers</option>
              <option>Electronics</option>
              <option>Health & Household</option>
              <option>Home & Kitchen</option>
              <option>Pet Supplies</option>
              <option>Sports & Outdoors</option>
              <option>Toys & Games</option>
              <option>Video Games</option>
            </optgroup>

            <optgroup label="Fashion">
              <option>Women’s Fashion</option>
              <option>Men’s Fashion</option>
              <option>Girls’ Fashion</option>
              <option>Boys’ Fashion</option>
            </optgroup>

            <optgroup label="Entertainment">
              <option>Movies & TV</option>
              <option>Music, CDs & Vinyl</option>
              <option>Prime Video</option>
              <option>Kindle Store</option>
            </optgroup>
          </select>

          <input type="text" placeholder="Search Amazon" />
          <button>
            <SearchIcon />
          </button>
        </div>

        {/* RIGHT */}
        <div className={styles["header__right"]}>
          {/* LANGUAGE */}
          <div className={`${styles["header__option"]} ${styles.language}`}>
            <img src={Flag} alt="US Flag" className={styles.flag} />
            <span className={styles.small}>EN</span>
          </div>

          {/* SIGN IN / SIGN OUT */}
          {!user ? (
            <Link to="/signin" className={styles["header__option"]}>
              <span className={styles.small}>Hello, Sign in</span>
              <span className={styles.bold}>Account & Lists</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={signOutUser}
              className={styles["header__option"]}
            >
              <span className={styles.small}>
                Hello, {user.email.split("@")[0]}
              </span>
              <span className={styles.bold}>Sign Out</span>
            </button>
          )}

          {/* ORDERS */}
          <Link to="/orders" className={styles["header__option"]}>
            <span className={styles.small}>Returns</span>
            <span className={styles.bold}>& Orders</span>
          </Link>

          {/* ✅ ADMIN PANEL (ONLY ADMIN) */}
          {user && role === "admin" && (
            <Link
              to="/admin/orders"
              className={styles["header__option"]}
              style={{ color: "#ffa41c" }}
            >
              <span className={styles.small}>Admin</span>
              <span className={styles.bold}>Dashboard</span>
            </Link>
          )}

          {/* CART */}
          <Link to="/cart" className={styles["header__cart"]}>
            <ProductionQuantityLimitsIcon fontSize="large" />
            <span className={styles["cart-badge"]}>{cartCount}</span>
          </Link>
        </div>
      </header>

      {/* ===== BOTTOM NAV ===== */}
      <nav className={styles.subheader}>
        <Link to="/" className={styles["subheader__menu"]}>☰ All</Link>
        <Link to="/deals">Today's Deals</Link>
        <Link to="/support">Customer Service</Link>
        <Link to="/registry">Registry</Link>
        <Link to="/giftcards">Gift Cards</Link>
        <Link to="/sell">Sell</Link>
      </nav>
    </div>
  );
}

export default Header;
