import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  Instagram,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
  RotateCcw,
  CreditCard,
  Play,
  SlidersHorizontal,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";
import { products, formatPrice } from "./data/products";
import Texwii3D from "./components/Texwii3D";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const root = useRef(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Featured");
  const [quickView, setQuickView] = useState(null);
  const [selectedSize, setSelectedSize] = useState(9);
  const [toast, setToast] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loadingScreen, setLoadingScreen] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const finishLoading = () => {
    setLoadingProgress(100);
    setLoadingScreen(false);
    setLoginOpen(true);
  };

  useEffect(() => {
    if (!loadingScreen) return;
    const fallback = window.setTimeout(() => {
      setLoadingScreen(false);
      setLoginOpen(true);
    }, 12000);
    return () => window.clearTimeout(fallback);
  }, [loadingScreen]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".nav-inner", { y: -26, opacity: 0, duration: 0.7 })
        .from(".hero-kicker", { y: 16, opacity: 0, duration: 0.45 }, "-=.2")
        .from(
          ".hero-title-line",
          {
            yPercent: 115,
            rotate: 2,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
          },
          "-=.2",
        )
        .from(
          ".hero-copy, .hero-actions, .hero-meta",
          { y: 22, opacity: 0, duration: 0.65, stagger: 0.1 },
          "-=.4",
        )
        .from(
          ".hero-shoe-wrap",
          { x: 60, opacity: 0, scale: 0.9, duration: 1.1 },
          "-=1",
        );
      gsap.to(".hero-shoe-wrap", {
        y: -18,
        rotate: -2,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-orbit", {
        rotate: 360,
        duration: 36,
        repeat: -1,
        ease: "none",
      });
      gsap.utils.toArray(".reveal").forEach((el) =>
        gsap.fromTo(
          el,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        ),
      );
      gsap.utils.toArray(".product-card").forEach((el, i) =>
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: (i % 4) * 0.07,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          },
        ),
      );
      gsap.to(".marquee-track", {
        xPercent: -25,
        duration: 24,
        repeat: -1,
        ease: "none",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2300);
    return () => clearTimeout(t);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    let list = products.filter(
      (p) =>
        (activeFilter === "All" || p.brand === activeFilter) &&
        `${p.name} ${p.subtitle} ${p.brand} ${p.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (sortBy === "Price: Low to High")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "Price: High to Low")
      list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "Name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeFilter, query, sortBy]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const addToCart = (product, size = selectedSize) => {
    setCart((prev) => {
      const found = prev.find(
        (item) => item.id === product.id && item.size === size,
      );
      return found
        ? prev.map((item) =>
            item.id === product.id && item.size === size
              ? { ...item, qty: item.qty + 1 }
              : item,
          )
        : [...prev, { ...product, size, qty: 1 }];
    });
    setToast(`${product.name} added to bag`);
    setCartOpen(true);
    setQuickView(null);
  };
  const changeQty = (id, size, delta) =>
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  const toggleWish = (id) =>
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  const openQuickView = (product) => {
    setQuickView(product);
    setSelectedSize(product.sizes.includes(9) ? 9 : product.sizes[0]);
  };
  const goShop = () =>
    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="app-shell" ref={root}>
      {loadingScreen && (
        <div
          className="intro-screen"
          role="status"
          aria-label="TEXWII is loading"
        >
          <video
            className="intro-video"
            autoPlay
            muted
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              const video = e.currentTarget;
              if (video.duration && Number.isFinite(video.duration))
                setLoadingProgress(
                  Math.min(
                    96,
                    Math.round((video.currentTime / video.duration) * 100),
                  ),
                );
            }}
            onEnded={() => {
              setLoadingProgress(100);
              window.setTimeout(() => {
                setLoadingScreen(false);
                setLoginOpen(true);
              }, 450);
            }}
            onError={() => {
              setLoadingScreen(false);
              setLoginOpen(true);
            }}
          >
            <source src="/texwii-loading.mp4" type="video/mp4" />
          </video>
          <div className="intro-vignette" />
          <div className="intro-topline">
            <span className="intro-dot" /> TEXWII / DROP 001{" "}
            <span>INDEPENDENT SNEAKER CULTURE</span>
          </div>
          <div className="intro-center">
            <div className="intro-wordmark">
              TEXWII<span>.</span>
            </div>
            <div className="intro-tagline">BUILT FROM THE STREETS.</div>
          </div>
          <div className="intro-bottom">
            <div className="intro-loading-copy">
              <span>PREPARING YOUR ROTATION</span>
              <strong>{String(loadingProgress).padStart(2, "0")}%</strong>
            </div>
            <div className="intro-progress">
              <span style={{ width: `${loadingProgress}%` }} />
            </div>
            <div className="intro-footer">
              <span>AUTHENTIC BY NATURE.</span>
              <button onClick={finishLoading}>
                SKIP INTRO <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="announcement">
        <span className="pulse-dot" /> FREE SHIPPING ON ORDERS OVER ₹5,000{" "}
        <span className="announcement-divider">/</span> TEXWII NEVER SLEEPS{" "}
        <ArrowUpRight size={12} />
      </div>
      <header className="site-header">
        <div className="nav-inner wrap">
          <a href="#home" className="wordmark" aria-label="TEXWII home">
            TEXWII<i>.</i>
          </a>
          <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
            <a href="#shop" onClick={() => setMobileMenu(false)}>
              Shop <span>01</span>
            </a>
            <a href="#collections" onClick={() => setMobileMenu(false)}>
              Collections <span>02</span>
            </a>
            <a href="#experience" onClick={() => setMobileMenu(false)}>
              3D Lab <span>03</span>
            </a>
            <a href="#story" onClick={() => setMobileMenu(false)}>
              Our story <span>04</span>
            </a>
            <a href="#footer" onClick={() => setMobileMenu(false)}>
              Contact <span>05</span>
            </a>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button account-trigger"
              onClick={() => setLoginOpen(true)}
              aria-label="Sign in"
            >
              <UserRound size={18} />
            </button>
            <button
              className="icon-button search-trigger"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <button
              className="icon-button wishlist-trigger"
              onClick={() => {
                setToast(
                  wishlist.length
                    ? `${wishlist.length} saved pair${wishlist.length > 1 ? "s" : ""}`
                    : "Tap a heart to save your favourites",
                );
              }}
              aria-label="Wishlist"
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <b className="count-badge">{wishlist.length}</b>
              )}
            </button>
            <button
              className="icon-button bag-trigger"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping bag"
            >
              <ShoppingBag size={18} />
              <b className="count-badge">{cartCount}</b>
            </button>
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="search-panel wrap">
            <Search size={17} />
            <input
              autoFocus
              placeholder="Search sneakers, brands, styles..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value)
                  document
                    .querySelector("#shop")
                    ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
            <button
              onClick={() => {
                setQuery("");
                setSearchOpen(false);
              }}
              aria-label="Close search"
            >
              <X size={17} />
            </button>
          </div>
        )}
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grain" />
          <div className="hero-grid wrap">
            <div className="hero-content">
              <div className="hero-kicker">
                <span className="kicker-line" /> INDEPENDENT SNEAKER CULTURE —
                EST. 2024
              </div>
              <h1 className="hero-title">
                <span className="hero-title-line">MORE THAN</span>
                <span className="hero-title-line">
                  JUST <em>SNEAKERS.</em>
                </span>
              </h1>
              <p className="hero-copy">
                For the ones who move different.
                <br />
                Icons, future classics, and pairs worth chasing.
              </p>
              <div className="hero-actions">
                <button className="btn btn-red" onClick={goShop}>
                  Explore the drop <ArrowRight size={16} />
                </button>
                <a className="text-link" href="#story">
                  <span className="play-icon">
                    <Play size={12} fill="currentColor" />
                  </span>{" "}
                  The TEXWII story
                </a>
              </div>
              <div className="hero-meta">
                <div>
                  <strong>08</strong>
                  <span>CURATED PAIRS</span>
                </div>
                <div className="meta-divider" />
                <div>
                  <strong>
                    01<span className="red-dot">.</span>
                  </strong>
                  <span>NO BAD TASTE</span>
                </div>
                <div className="meta-note">
                  Built for the
                  <br /> streets, not the shelf.
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-backdrop" />
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-index">
                01 <span>/</span> 04
              </div>
              <img
                className="hero-shoe-wrap"
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1300&q=90"
                alt="Red and white high-top sneaker"
              />
              <div className="hero-stamp">
                <span>TEXWII</span>
                <small>
                  DROP
                  <br />
                  001
                </small>
              </div>
              <div className="hero-image-caption">
                <span>THE ORIGINAL ROTATION</span>
                <span>01 — 08</span>
              </div>
              <div className="vertical-note">
                AUTHENTIC BY NATURE · TEXWII BY CHOICE
              </div>
            </div>
          </div>
          <div className="hero-bottom wrap">
            <span>
              <ShieldCheck size={15} /> 100% AUTHENTIC
            </span>
            <span>
              <Truck size={16} /> SHIPPING ACROSS INDIA
            </span>
            <span>
              <RotateCcw size={15} /> 7-DAY EASY RETURNS
            </span>
            <span className="hero-bottom-right">TEXWII / VOL. 001</span>
          </div>
        </section>

        <div className="marquee-band">
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>
                FIND YOUR <b>FREQUENCY</b>
                <i>✳</i> BREAK THE <b>ORDINARY</b>
                <i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="shop-section section-pad wrap" id="shop">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">
                <span /> THE ROTATION / 001
              </div>
              <h2>
                FRESH <em>OFF</em>
                <br className="mobile-break" /> THE BOX
                <span className="red-dot">.</span>
              </h2>
            </div>
            <p className="section-description">
              Good taste isn't accidental.
              <br />
              Meet the pairs making noise right now.
            </p>
          </div>
          <div className="shop-toolbar reveal">
            <div
              className="filter-tabs"
              role="tablist"
              aria-label="Filter by brand"
            >
              {[
                "All",
                "Nike",
                "Jordan",
                "Adidas",
                "New Balance",
                "Puma",
                "Converse",
              ].map((brand) => (
                <button
                  key={brand}
                  className={activeFilter === brand ? "active" : ""}
                  onClick={() => setActiveFilter(brand)}
                >
                  {brand}
                </button>
              ))}
            </div>
            <div className="toolbar-right">
              <button
                className="filter-mobile"
                onClick={() => setMobileFilters(!mobileFilters)}
              >
                <SlidersHorizontal size={15} /> Filter
              </button>
              <label className="sort-select">
                <span>SORT BY</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Name</option>
                </select>
                <ChevronDown size={14} />
              </label>
            </div>
          </div>
          {mobileFilters && (
            <div className="mobile-filter-panel">
              {[
                "All",
                "Nike",
                "Jordan",
                "Adidas",
                "New Balance",
                "Puma",
                "Converse",
              ].map((brand) => (
                <button
                  key={brand}
                  className={activeFilter === brand ? "active" : ""}
                  onClick={() => {
                    setActiveFilter(brand);
                    setMobileFilters(false);
                  }}
                >
                  {brand}
                </button>
              ))}
            </div>
          )}
          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div
                  className="product-image-area"
                  onClick={() => openQuickView(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openQuickView(product)}
                  aria-label={`View ${product.name}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading={index > 3 ? "lazy" : "eager"}
                  />
                  <div className="image-shade" />
                  <span
                    className={`product-tag ${product.tag === "Limited" ? "tag-red" : ""}`}
                  >
                    {product.tag}
                  </span>
                  <button
                    className={`wish-button ${wishlist.includes(product.id) ? "wished" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWish(product.id);
                    }}
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      size={17}
                      fill={
                        wishlist.includes(product.id) ? "currentColor" : "none"
                      }
                    />
                  </button>
                  <button
                    className="quick-add"
                    onClick={(e) => {
                      e.stopPropagation();
                      openQuickView(product);
                    }}
                  >
                    QUICK VIEW <ArrowUpRight size={14} />
                  </button>
                  <span className="product-number">TX—0{product.id}</span>
                </div>
                <div className="product-info">
                  <div className="product-brand">
                    {product.brand.toUpperCase()}
                  </div>
                  <button
                    className="product-name"
                    onClick={() => openQuickView(product)}
                  >
                    {product.name}
                    <ArrowUpRight size={14} />
                  </button>
                  <div className="product-subtitle">{product.subtitle}</div>
                  <div className="product-price">
                    <strong>{formatPrice(product.price)}</strong>
                    {product.oldPrice && (
                      <del>{formatPrice(product.oldPrice)}</del>
                    )}
                    <button
                      onClick={() =>
                        addToCart(
                          product,
                          product.sizes.includes(9) ? 9 : product.sizes[0],
                        )
                      }
                      aria-label={`Add ${product.name} to bag`}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <Search size={26} />
              <h3>No pairs found.</h3>
              <p>Try another name or clear your filters.</p>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setQuery("");
                  setActiveFilter("All");
                }}
              >
                Clear filters <X size={14} />
              </button>
            </div>
          )}
          <div className="shop-bottom reveal">
            <span>
              SHOWING {filteredProducts.length.toString().padStart(2, "0")} /{" "}
              {products.length.toString().padStart(2, "0")} PAIRS
            </span>
            <span className="shop-bottom-line" />
            <button
              onClick={() => {
                setActiveFilter("All");
                setQuery("");
                setSortBy("Featured");
              }}
            >
              RESET THE ROTATION <RotateCcw size={13} />
            </button>
          </div>
        </section>

        <section id="experience" className="section-pad wrap texwii-3d-section">
          <div className="eyebrow">
            <span /> TEXWII / 3D LAB
          </div>
          <h2>
            ROTATE YOUR <em>NEXT PAIR.</em>
          </h2>
          <p className="section-description">
            Every angle. Every detail. Your next rotation.
          </p>
          <Texwii3D />
        </section>

        <section className="campaign-section" id="collections">
          <div className="campaign-wrap wrap">
            <div className="campaign-image reveal">
              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1800&q=95"
                alt="High-detail red and white sneaker campaign for TEXWII"
                loading="lazy"
              />
              <div className="campaign-image-overlay" />
              <span className="campaign-image-index">CAMPAIGN / 001</span>
              <span className="campaign-circle">
                THE
                <br />
                TEXWII
                <br />
                <b>
                  NEVER
                  <br />
                  FOLLOWS.
                </b>
              </span>
            </div>
            <div className="campaign-copy reveal">
              <div className="eyebrow">
                <span /> NOT MADE FOR EVERYONE
              </div>
              <h2>
                BUILT FROM
                <br />
                THE <em>STREETS.</em>
              </h2>
              <p>
                Some call it a shoe. We call it a statement. The right pair can
                change the way you walk into a room — and how you see the world
                outside it.
              </p>
              <p>
                We bring together iconic silhouettes, emerging favourites, and
                the pairs you’ll wish you copped sooner. No noise. Just the good
                stuff.
              </p>
              <a className="underlined-link" href="#shop">
                FIND YOUR PAIR <ArrowUpRight size={16} />
              </a>
              <div className="campaign-stats">
                <div>
                  <strong>
                    100<span>%</span>
                  </strong>
                  <small>AUTHENTIC PAIRS</small>
                </div>
                <div>
                  <strong>
                    07<span>D</span>
                  </strong>
                  <small>RETURN WINDOW</small>
                </div>
                <div>
                  <strong>
                    01<span>TEXWII</span>
                  </strong>
                  <small>ONE CULTURE</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="manifesto-section wrap section-pad" id="story">
          <div className="manifesto-top reveal">
            <span className="eyebrow">
              <span /> THE TEXWII MANIFESTO
            </span>
            <span className="manifesto-index">TEXWII / 2026</span>
          </div>
          <div className="manifesto-copy reveal">
            <p>
              WE DON'T <span>CHASE</span>
              <br />
              THE HYPE.
            </p>
            <p>
              WE <em>WALK</em>
              <br />
              OUR OWN.
            </p>
          </div>
          <div className="manifesto-bottom reveal">
            <p>
              For the collectors. The everyday originals.
              <br />
              The ones who know the details matter.
            </p>
            <span>
              STAY DIFFERENT. STAY IN MOTION. <ArrowDownRight size={16} />
            </span>
          </div>
        </section>

        <section className="newsletter-section">
          <div className="newsletter-bg-word">TEXWII</div>
          <div className="newsletter-shoe">
            <img
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=95"
              alt="Red and white sneaker from the TEXWII drop"
              loading="lazy"
            />
          </div>
          <div className="newsletter-content wrap reveal">
            <div className="eyebrow">
              <span /> THE INNER CIRCLE
            </div>
            <h2>
              GET IN BEFORE
              <br />
              THE <em>DROP.</em>
            </h2>
            <p>
              Early access. Limited releases. No spam, ever.
              <br />
              Just the good stuff, straight to your inbox.
            </p>
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) {
                  setSubscribed(true);
                  setEmail("");
                } else setToast("Enter a valid email address");
              }}
            >
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                {subscribed ? <Check size={18} /> : <ArrowRight size={18} />}
              </button>
            </form>
            <div className="newsletter-note">
              {subscribed
                ? "YOU’RE ON THE LIST. SEE YOU AT THE NEXT DROP."
                : "BY JOINING, YOU AGREE TO RECEIVE TEXWII UPDATES. UNSUBSCRIBE ANYTIME."}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="wordmark">
              TEXWII<i>.</i>
            </a>
            <p>
              Independent sneaker culture.
              <br />
              For people who move different.
            </p>
            <div className="social-links">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
              >
                P
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <Play size={14} />
              </a>
            </div>
          </div>
          <div className="footer-column">
            <span>EXPLORE</span>
            <a href="#shop">Shop all</a>
            <a href="#collections">Collections</a>
            <a href="#story">Our story</a>
            <a href="#shop">Latest drops</a>
          </div>
          <div className="footer-column">
            <span>THE DETAILS</span>
            <a
              href="#footer"
              onClick={() =>
                setToast("Shipping across India. Free shipping over ₹5,000.")
              }
            >
              Shipping info
            </a>
            <a
              href="#footer"
              onClick={() =>
                setToast("Easy returns within 7 days on eligible unworn pairs.")
              }
            >
              Returns & exchanges
            </a>
            <a
              href="#footer"
              onClick={() =>
                setToast("Every pair is checked for authenticity.")
              }
            >
              Authenticity
            </a>
            <a href="mailto:hello@texwii.example">Get in touch</a>
          </div>
          <div className="footer-note">
            <span>THE TEXWII CODE / 001</span>
            <p>
              Wear what moves you.
              <br />
              Leave a little noise behind.
            </p>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 TEXWII. BUILT WITH INTENTION.</span>
          <span>
            INDEPENDENT BY DESIGN <i>✳</i> INDIA
          </span>
          <a href="#home">PRIVACY / TERMS</a>
        </div>
      </footer>

      {loginOpen && (
        <div
          className="overlay login-overlay"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setLoginOpen(false)
          }
        >
          <section
            className="login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
          >
            <button
              className="close-button login-close"
              onClick={() => setLoginOpen(false)}
              aria-label="Close sign in"
            >
              <X size={20} />
            </button>
            <div className="login-art">
              <span className="login-art-kicker">TEXWII / MEMBERS ONLY</span>
              <div className="login-art-copy">
                YOUR NEXT
                <br />
                PAIR IS <em>PERSONAL.</em>
              </div>
              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=90"
                alt="Red and white sneaker"
              />
              <span className="login-art-index">DROP 001 — THE ROTATION</span>
            </div>
            <div className="login-form-panel">
              <a
                href="#home"
                className="wordmark login-wordmark"
                onClick={() => setLoginOpen(false)}
              >
                TEXWII<i>.</i>
              </a>
              <span className="eyebrow">
                <span /> THE INNER CIRCLE
              </span>
              <h2 id="login-title">
                {loginMode === "login" ? (
                  <>
                    WELCOME <em>BACK.</em>
                  </>
                ) : (
                  <>
                    JOIN THE <em>ROTATION.</em>
                  </>
                )}
              </h2>
              <p>
                {loginMode === "login"
                  ? "Sign in to keep your favourites close and your next drop closer."
                  : "Create your account for a more personal sneaker rotation."}
              </p>
              <form
                className="login-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setLoginOpen(false);
                  setToast(
                    loginMode === "login"
                      ? "Demo sign-in only — connect authentication to enable accounts."
                      : "Demo account form only — connect authentication to create accounts.",
                  );
                  setLoginPassword("");
                }}
              >
                {loginMode === "signup" && (
                  <label className="login-field">
                    <span>YOUR NAME</span>
                    <div>
                      <UserRound size={16} />
                      <input
                        type="text"
                        placeholder="Name"
                        autoComplete="name"
                        required
                      />
                    </div>
                  </label>
                )}
                <label className="login-field">
                  <span>EMAIL ADDRESS</span>
                  <div>
                    <Mail size={16} />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                </label>
                <label className="login-field">
                  <span>PASSWORD</span>
                  <div>
                    <LockKeyhole size={16} />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="At least 8 characters"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      autoComplete={
                        loginMode === "login"
                          ? "current-password"
                          : "new-password"
                      }
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </label>
                {loginMode === "login" && (
                  <button
                    type="button"
                    className="forgot-password"
                    onClick={() =>
                      setToast(
                        "Password reset needs a connected authentication service.",
                      )
                    }
                  >
                    Forgot password?
                  </button>
                )}
                <button className="btn btn-red login-submit" type="submit">
                  {loginMode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}{" "}
                  <ArrowRight size={16} />
                </button>
              </form>
              <div className="login-switch">
                {loginMode === "login"
                  ? "NEW TO TEXWII?"
                  : "ALREADY IN THE CIRCLE?"}{" "}
                <button
                  onClick={() =>
                    setLoginMode(loginMode === "login" ? "signup" : "login")
                  }
                >
                  {loginMode === "login" ? "CREATE ACCOUNT" : "SIGN IN"}
                </button>
              </div>
              <div className="login-legal">
                BY CONTINUING, YOU AGREE TO OUR TERMS & PRIVACY POLICY.
              </div>
            </div>
          </section>
        </div>
      )}
      {cartOpen && (
        <div
          className="overlay"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setCartOpen(false)
          }
        >
          <aside className="drawer cart-drawer">
            <div className="drawer-head">
              <div>
                <span className="eyebrow">
                  <span /> YOUR ROTATION
                </span>
                <h2>
                  THE BAG <em>({cartCount})</em>
                </h2>
              </div>
              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
              >
                <X size={21} />
              </button>
            </div>
            {cart.length === 0 ? (
              <div className="cart-empty">
                <div className="empty-bag">
                  <ShoppingBag size={32} />
                </div>
                <h3>
                  Nothing in the bag. <em>Yet.</em>
                </h3>
                <p>Your next favourite pair is waiting.</p>
                <button
                  className="btn btn-red"
                  onClick={() => {
                    setCartOpen(false);
                    goShop();
                  }}
                >
                  Explore the drop <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={`${item.id}-${item.size}`}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <span className="product-brand">
                          {item.brand.toUpperCase()}
                        </span>
                        <strong>{item.name}</strong>
                        <small>
                          {item.subtitle} / SIZE {item.size}
                        </small>
                        <b>{formatPrice(item.price)}</b>
                        <div className="qty-control">
                          <button
                            onClick={() => changeQty(item.id, item.size, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span>{item.qty}</span>
                          <button
                            onClick={() => changeQty(item.id, item.size, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            className="remove-item"
                            onClick={() =>
                              changeQty(item.id, item.size, -item.qty)
                            }
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div>
                    <span>SUBTOTAL</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <div>
                    <span>SHIPPING</span>
                    <strong>
                      {subtotal >= 5000 ? "COMPLIMENTARY" : formatPrice(199)}
                    </strong>
                  </div>
                  <p>
                    <ShieldCheck size={14} />{" "}
                    {subtotal >= 5000
                      ? "You unlocked free shipping."
                      : `Add ${formatPrice(5000 - subtotal)} for free shipping.`}
                  </p>
                  <button
                    className="btn btn-red checkout-btn"
                    onClick={() =>
                      setToast(
                        "Demo checkout — connect a payment provider to accept orders.",
                      )
                    }
                  >
                    CHECKOUT <ArrowRight size={16} />
                  </button>
                  <small className="secure-note">
                    <CreditCard size={13} /> SECURE CHECKOUT · PAYMENT DEMO
                  </small>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {quickView && (
        <div
          className="overlay"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setQuickView(null)
          }
        >
          <div className="quick-view-modal">
            <button
              className="close-button modal-close"
              onClick={() => setQuickView(null)}
              aria-label="Close product"
            >
              <X size={20} />
            </button>
            <div className="quick-image">
              <img src={quickView.image} alt={quickView.name} />
              <span className="product-tag tag-red">{quickView.tag}</span>
            </div>
            <div className="quick-info">
              <span className="eyebrow">
                <span /> {quickView.brand.toUpperCase()} / TX—0{quickView.id}
              </span>
              <h2>
                {quickView.name}
                <br />
                <em>{quickView.subtitle}</em>
              </h2>
              <div className="quick-price">
                {formatPrice(quickView.price)}{" "}
                {quickView.oldPrice && (
                  <del>{formatPrice(quickView.oldPrice)}</del>
                )}
              </div>
              <p>{quickView.description}</p>
              <div className="size-heading">
                <span>SELECT SIZE (UK)</span>
                <button
                  onClick={() =>
                    setToast(
                      "Use your usual UK sneaker size. If between sizes, check brand guidance.",
                    )
                  }
                >
                  SIZE GUIDE ↗
                </button>
              </div>
              <div className="size-grid">
                {quickView.sizes.map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? "selected" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button
                className="btn btn-red add-to-bag"
                onClick={() => addToCart(quickView, selectedSize)}
              >
                ADD TO BAG — {formatPrice(quickView.price)}{" "}
                <ArrowRight size={16} />
              </button>
              <div className="quick-perks">
                <span>
                  <ShieldCheck size={15} /> Authenticity checked
                </span>
                <span>
                  <Truck size={15} /> Ships across India
                </span>
                <span>
                  <RotateCcw size={15} /> 7-day returns
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="toast">
          <Check size={16} />
          {toast}
          <button
            onClick={() => setToast("")}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
export default App;
