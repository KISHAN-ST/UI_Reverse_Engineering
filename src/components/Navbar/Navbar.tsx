import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Handbag, Heart, Menu, Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import ScrollProgress from "./ScrollProgress";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { categories } from "../../data/categories";
import { NAV_SOLID_THRESHOLD, formatPrice } from "../../data/config";
import { searchProducts } from "../../data/products";
import { selectCartCount, useShopStore } from "../../store/useShopStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useUiStore } from "../../store/useUiStore";
import { Logo } from "../common/Logo";
import { ShopMenu } from "./ShopMenu";
import "./Navbar.css";

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const cartCount = useShopStore(selectCartCount);
  const wishCount = useShopStore((s) => s.wishlist.length);
  const openCart = useUiStore((s) => s.openCart);
  const navHidden = useUiStore((s) => s.navHidden);
  const user = useAuthStore((s) => s.user);
  const shopRef = useRef<HTMLLIElement>(null);
  const searchRef = useRef<HTMLFormElement>(null);
  const listId = useId();

  // Off the homepage the navbar tucks away once you scroll, and a purple
  // reading-progress line takes its place (team request).
  const [pastTop, setPastTop] = useState(false);
  const hideForRead = !isHome && pastTop;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > NAV_SOLID_THRESHOLD);
      setPastTop(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setShopOpen(false);
    setMobileOpen(false);
    setSearchFocused(false);
  }

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (shopRef.current && !shopRef.current.contains(e.target as Node))
        setShopOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setSearchFocused(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShopOpen(false);
        setSearchFocused(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = !isHome || scrolled || mobileOpen;
  const results = searchProducts(query).slice(0, 6);
  const showResults = searchFocused && query.trim().length > 0;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchFocused(false);
    navigate(`/shop?q=${encodeURIComponent(q)}`);
  };

  const searchForm = (variant: "desktop" | "mobile") => (
    <form
      ref={variant === "desktop" ? searchRef : undefined}
      className={`nav-search nav-search--${variant}`}
      role="search"
      onSubmit={submitSearch}
    >
      <Search
        className="nav-search__icon"
        size={17}
        strokeWidth={2}
        aria-hidden="true"
      />
      <input
        type="search"
        placeholder="Search devices"
        aria-label="Search products"
        aria-controls={variant === "desktop" ? listId : undefined}
        aria-expanded={variant === "desktop" ? showResults : undefined}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setSearchFocused(true)}
      />
      {variant === "desktop" ? (
        <AnimatePresence>
          {showResults ? (
            <motion.div
              id={listId}
              className="nav-search__results"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {results.length ? (
                <ul>
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/product/${p.id}`}
                        onClick={() => setQuery("")}
                      >
                        <span>
                          <small>{p.brand}</small>
                          {p.name}
                        </span>
                        <span className="tabular">{formatPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="nav-search__empty">
                  No devices match “{query.trim()}”.
                </p>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </form>
  );

  const hidden = (navHidden || hideForRead) && !mobileOpen;

  return (
    <>
      {!isHome ? <ScrollProgress visible={hidden} /> : null}
      <header
        className={`navbar ${solid ? "navbar--solid" : ""} ${hidden ? "navbar--hidden" : ""}`}
        data-solid={solid}
        data-hidden={hidden}
      >
        <nav
          className="navbar__inner container container--wide"
          aria-label="Primary"
        >
          <div className="navbar__left">
            <Logo />
            <ul className="navbar__links">
              <li className="navbar__shop" ref={shopRef}>
                <button
                  type="button"
                  className="navbar__link"
                  aria-expanded={shopOpen}
                  aria-haspopup="true"
                  onClick={() => setShopOpen((o) => !o)}
                >
                  Shop
                  <ChevronDown
                    size={16}
                    className={`navbar__chev ${shopOpen ? "is-open" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {shopOpen ? <ShopMenu /> : null}
                </AnimatePresence>
              </li>
              <li>
                <NavLink to="/new-in" className="navbar__link">
                  New in
                </NavLink>
              </li>
              <li>
                <NavLink to="/pc-builder" className="navbar__link">
                  PC Builder
                </NavLink>
              </li>
              <li>
                <NavLink to="/offers" className="navbar__link">
                  Offers
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="navbar__right">
            {searchForm("desktop")}
            <Link
              to="/wishlist"
              className="navbar__icon"
              aria-label={`Wishlist, ${wishCount} items`}
            >
              <Heart size={21} strokeWidth={1.8} />
              {wishCount > 0 ? (
                <span className="navbar__badge navbar__badge--soft">
                  {wishCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              className="navbar__icon"
              aria-label={`Cart, ${cartCount} items`}
              onClick={openCart}
            >
              <Handbag size={21} strokeWidth={1.8} />
              <AnimatePresence>
                {cartCount > 0 ? (
                  <motion.span
                    key={cartCount}
                    className="navbar__badge"
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 600, damping: 18 }}
                  >
                    {cartCount}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </button>
            <Link
              to="/signin"
              className="navbar__signin"
              data-testid="nav-account"
            >
              {user ? `Hi, ${user.name}` : "Sign in"}
            </Link>
            <button
              type="button"
              className="navbar__icon navbar__burger"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="container">
                {searchForm("mobile")}
                <p className="mobile-menu__label">Shop</p>
                <ul className="mobile-menu__cats">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link to={`/shop/${c.slug}`}>
                        <span className="shop-menu__num">{c.number}</span>{" "}
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="mobile-menu__links">
                  <li>
                    <Link to="/new-in">New in</Link>
                  </li>
                  <li>
                    <Link to="/pc-builder">PC Builder</Link>
                  </li>
                  <li>
                    <Link to="/offers">Offers</Link>
                  </li>
                  <li>
                    <Link to="/wishlist">Wishlist ({wishCount})</Link>
                  </li>
                </ul>
                <Link
                  to="/signin"
                  className="navbar__signin mobile-menu__signin"
                >
                  {user ? `Hi, ${user.name}` : "Sign in"}
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
