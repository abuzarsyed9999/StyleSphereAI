// src/pages/shop/ShopPage.jsx
import { useState, useEffect, useMemo } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import {
  ALL_PRODUCTS,
  CATEGORIES_LIST,
  PRICE_RANGES,
  BANNER,
} from "./data/shopData";
import FiltersSidebar from "./components/FiltersSidebar";
import ShopToolbar from "./components/ShopToolbar";
import { GridCard, ListCard } from "./components/ShopProductCard";
import ShopPagination from "./components/ShopPagination";
import MobileFiltersDrawer from "./components/MobileFiltersDrawer";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

/* ── Inject styles once ── */
let _injected = false;
function injectStyles() {
  if (_injected || typeof document === "undefined") return;
  _injected = true;
  const s = document.createElement("style");
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; }
    body { font-family:'DM Sans',sans-serif; }
    
    @keyframes shopShimmer { 
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    
    @keyframes shopSkeleton { 
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    
    @keyframes shopFadeUp { 
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes shopFadeIn { 
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes shopScaleIn { 
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    
    @keyframes shopSlideInLeft { 
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes shopSlideInRight { 
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes shopPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    
    @keyframes shopFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }
    
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--scrollbar-track, #f8f7f5); }
    ::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb, #d4d2ce); border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--scrollbar-thumb-hover, #b8b6b2); }
    
    .category-tab {
      transition: all 0.2s ease;
      position: relative;
    }
    
    .category-tab::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 2px;
      background: #e85d04;
      transition: width 0.3s ease;
    }
    
    .category-tab:hover::after {
      width: 80%;
    }
    
    .category-tab.active::after {
      width: 80%;
    }
    
    .banner-shimmer {
      position: relative;
      overflow: hidden;
    }
    
    .banner-shimmer::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      animation: shimmer 3s infinite;
    }
    
    @media (max-width: 768px) {
      .product-grid-enter {
        animation: shopFadeUp 0.4s ease;
      }
    }
  `;
  document.head.appendChild(s);
}

const EMPTY_FILTERS = {
  categories: [],
  brands: [],
  sizes: [],
  colors: [],
  priceRanges: [],
  minRating: null,
  maxPrice: 600,
};

const PER_PAGE = 12;

export default function ShopPage() {
  const { isDark } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    injectStyles();
    window.scrollTo(0, 0);
  }, []);

  const [filters, setFilters] = useState({ ...EMPTY_FILTERS });
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid2");
  const [page, setPage] = useState(1);
  const [wishlist, setWishlist] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catTab, setCatTab] = useState("All");
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredBanner, setHoveredBanner] = useState(false);

  const toggleWish = (id) =>
    setWishlist((w) =>
      w.includes(id) ? w.filter((x) => x !== id) : [...w, id],
    );

  /* ── Filter logic ── */
  const filtered = useMemo(() => {
    setIsLoading(true);
    let list = [...ALL_PRODUCTS];

    /* Category tab */
    if (catTab !== "All") list = list.filter((p) => p.category === catTab);

    /* Sidebar filters */
    if (filters.categories?.length)
      list = list.filter((p) => filters.categories.includes(p.category));
    if (filters.brands?.length)
      list = list.filter((p) => filters.brands.includes(p.brand));
    if (filters.sizes?.length)
      list = list.filter((p) =>
        p.sizes?.some((s) => filters.sizes.includes(s)),
      );
    if (filters.colors?.length)
      list = list.filter((p) =>
        p.colors?.some((c) => filters.colors.includes(c)),
      );
    if (filters.priceRanges?.length) {
      list = list.filter((p) =>
        filters.priceRanges.some((label) => {
          const range = PRICE_RANGES.find((r) => r.label === label);
          return range && p.price >= range.min && p.price <= range.max;
        }),
      );
    }
    if (filters.maxPrice < 600)
      list = list.filter((p) => p.price <= filters.maxPrice);
    if (filters.minRating)
      list = list.filter((p) => p.rating >= filters.minRating);

    /* Sort */
    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating")
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (sort === "popular")
      list.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
    if (sort === "newest") list.sort((a, b) => b.id - a.id);

    setTimeout(() => setIsLoading(false), 200);
    return list;
  }, [filters, sort, catTab]);

  /* Paginate */
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const goPage = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* Filter change handler */
  const handleFilter = (key, val) => {
    setPage(1);
    setFilters((f) => ({ ...f, [key]: val }));
  };

  /* Remove single chip */
  const handleRemove = (key, val) => {
    setPage(1);
    if (val === null) {
      setFilters((f) => ({ ...f, [key]: null }));
      return;
    }
    if (Array.isArray(filters[key])) {
      setFilters((f) => ({ ...f, [key]: f[key].filter((x) => x !== val) }));
    } else {
      setFilters((f) => ({ ...f, [key]: val }));
    }
  };

  const handleClear = () => {
    setFilters({ ...EMPTY_FILTERS });
    setPage(1);
  };

  /* Product counts for sidebar */
  const productCounts = useMemo(() => {
    const categories = {};
    const brands = {};
    ALL_PRODUCTS.forEach((p) => {
      categories[p.category] = (categories[p.category] || 0) + 1;
      brands[p.brand] = (brands[p.brand] || 0) + 1;
    });
    return { categories, brands };
  }, []);

  const PAD = "clamp(16px,4vw,64px)";
  const cols = view === "grid3" ? 3 : view === "grid2" ? 2 : 1;

  // Theme-based colors
  const bgColor = isDark ? "#0f0f0f" : "#ffffff";
  const textColor = isDark ? "#ffffff" : "#1a1a1a";
  const borderColor = isDark ? "#333" : "#e8e6e2";
  const mutedColor = isDark ? "#888" : "#aaa";
  const accentColor = "#e85d04";

  return (
    <>
      <Navbar />
      <div
        style={{
          background: bgColor,
          color: textColor,
          minHeight: "100vh",
          fontFamily: "'DM Sans',sans-serif",
          transition: "all 0.3s ease",
        }}
      >
        {/* ── Sale banner with animation ── */}
        <div
          className="banner-shimmer"
          style={{
            background: BANNER.bg,
            padding: "14px 20px",
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(12px,2vw,28px)",
            flexWrap: "wrap",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
            transition: "all 0.3s ease",
            transform: hoveredBanner ? "scale(1.01)" : "scale(1)",
            boxShadow: hoveredBanner ? "0 4px 20px rgba(0,0,0,0.2)" : "none",
          }}
          onMouseEnter={() => setHoveredBanner(true)}
          onMouseLeave={() => setHoveredBanner(false)}
          onClick={() => {
            handleFilter("tags", ["sale"]);
            window.scrollTo({ top: 400, behavior: "smooth" });
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontSize: "1.2rem",
                animation: "shopFloat 3s ease infinite",
              }}
            >
              🏷️
            </span>
            <p
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: ".8rem",
                fontWeight: 500,
                color: "#fff",
                letterSpacing: ".04em",
              }}
            >
              <strong style={{ fontSize: ".9rem" }}>{BANNER.title}</strong> —{" "}
              {BANNER.sub}
            </p>
          </div>
          <button
            style={{
              fontSize: ".72rem",
              fontWeight: 600,
              color: "#fff",
              textDecoration: "none",
              borderBottom: "1px solid rgba(255,255,255,.5)",
              paddingBottom: 2,
              letterSpacing: ".08em",
              textTransform: "uppercase",
              fontFamily: "'DM Sans',sans-serif",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderBottomColor = "#fff";
              e.currentTarget.style.transform = "translateX(5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderBottomColor = "rgba(255,255,255,.5)";
              e.currentTarget.style.transform = "translateX(0)";
            }}
          >
            {BANNER.cta}
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* ── Page header ── */}
        <div
          style={{
            padding: `clamp(28px,5vw,48px) ${PAD} clamp(20px,3vw,28px)`,
            borderBottom: `1px solid ${borderColor}`,
            background: isDark ? "#1a1a1a" : "#fafafa",
          }}
        >
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            {["Home", "Shop", catTab !== "All" ? catTab : null]
              .filter(Boolean)
              .map((crumb, i, arr) => (
                <span
                  key={crumb}
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  {i > 0 && (
                    <svg
                      width="10"
                      height="10"
                      fill="none"
                      stroke={mutedColor}
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  )}
                  <span
                    style={{
                      fontSize: ".72rem",
                      color: i === arr.length - 1 ? textColor : mutedColor,
                      fontFamily: "'DM Sans',sans-serif",
                      fontWeight: i === arr.length - 1 ? 600 : 400,
                    }}
                  >
                    {crumb}
                  </span>
                </span>
              ))}
          </div>

          {/* Title row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ animation: "shopSlideInLeft 0.6s ease" }}>
              <h1
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "clamp(1.8rem,4vw,2.8rem)",
                  fontStyle: "italic",
                  color: textColor,
                  lineHeight: 1.08,
                  marginBottom: 8,
                }}
              >
                {catTab === "All" ? "All Products" : catTab}
              </h1>
              <p
                style={{
                  fontSize: ".82rem",
                  color: mutedColor,
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                Discover our curated selection of premium fashion
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                animation: "shopSlideInRight 0.6s ease",
              }}
            >
              <span
                style={{
                  fontSize: ".9rem",
                  color: accentColor,
                  fontWeight: 600,
                }}
              >
                {filtered.length} products
              </span>
            </div>
          </div>

          {/* Category tabs with scroll */}
          <div
            style={{
              display: "flex",
              gap: 2,
              marginTop: 28,
              overflowX: "auto",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
              paddingBottom: 5,
            }}
          >
            {CATEGORIES_LIST.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCatTab(cat);
                  setPage(1);
                }}
                className={`category-tab ${catTab === cat ? "active" : ""}`}
                style={{
                  flexShrink: 0,
                  height: 40,
                  padding: "0 20px",
                  border: "none",
                  background: "transparent",
                  color: catTab === cat ? accentColor : mutedColor,
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".8rem",
                  fontWeight: catTab === cat ? 600 : 400,
                  cursor: "pointer",
                  transition: "all .2s ease",
                  whiteSpace: "nowrap",
                  position: "relative",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Main layout ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: "clamp(24px,4vw,48px)",
            padding: `clamp(28px,5vw,48px) ${PAD}`,
            alignItems: "start",
          }}
          id="shop-layout"
        >
          {/* ── LEFT: Filters sidebar ── */}
          <div
            style={{
              position: "sticky",
              top: 100,
              animation: "shopSlideInLeft 0.7s ease",
            }}
            id="shop-sidebar"
          >
            <FiltersSidebar
              filters={filters}
              onChange={handleFilter}
              onClear={handleClear}
              productCounts={productCounts}
            />
          </div>

          {/* ── RIGHT: Products ── */}
          <div style={{ minWidth: 0, animation: "shopFadeIn 0.7s ease" }}>
            <ShopToolbar
              total={filtered.length}
              view={view}
              onViewChange={(v) => {
                setView(v);
                setPage(1);
              }}
              sort={sort}
              onSortChange={(s) => {
                setSort(s);
                setPage(1);
              }}
              filters={filters}
              onRemoveFilter={handleRemove}
              onClearAll={handleClear}
              onMobileFilterOpen={() => setMobileOpen(true)}
            />

            {/* Loading skeleton */}
            {isLoading && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    view === "list" ? "1fr" : `repeat(${cols}, 1fr)`,
                  gap: "20px",
                }}
              >
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: view === "list" ? 200 : 300,
                      background: isDark ? "#2d2d2d" : "#f0f0f0",
                      borderRadius: 12,
                      animation: "shopSkeleton 1.5s ease infinite",
                      backgroundImage: `linear-gradient(90deg, 
                        ${isDark ? "#2d2d2d" : "#f0f0f0"} 25%, 
                        ${isDark ? "#3d3d3d" : "#e0e0e0"} 50%, 
                        ${isDark ? "#2d2d2d" : "#f0f0f0"} 75%)`,
                      backgroundSize: "200% 100%",
                    }}
                  />
                ))}
              </div>
            )}

            {/* Empty state with animation */}
            {!isLoading && paginated.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "100px 20px",
                  animation: "shopScaleIn 0.5s ease",
                }}
              >
                <div
                  style={{
                    fontSize: "4rem",
                    marginBottom: 20,
                    animation: "shopFloat 3s ease infinite",
                  }}
                >
                  🔍
                </div>
                <h3
                  style={{
                    fontFamily: "'DM Serif Display',serif",
                    fontSize: "1.6rem",
                    fontStyle: "italic",
                    color: textColor,
                    marginBottom: 12,
                  }}
                >
                  No results found
                </h3>
                <p
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".9rem",
                    color: mutedColor,
                    marginBottom: 28,
                    maxWidth: 400,
                    margin: "0 auto 28px",
                  }}
                >
                  We couldn't find any products matching your criteria. Try
                  adjusting your filters or clearing them.
                </p>
                <button
                  onClick={handleClear}
                  style={{
                    height: 48,
                    padding: "0 32px",
                    borderRadius: 30,
                    border: "none",
                    background: accentColor,
                    color: "#fff",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: "0 4px 12px rgba(232,93,4,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#c1440e";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 20px rgba(232,93,4,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = accentColor;
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(232,93,4,0.3)";
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Product grid / list with staggered animation */}
            {!isLoading && paginated.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    view === "list" ? "1fr" : `repeat(${cols}, 1fr)`,
                  gap: "clamp(16px,2.5vw,24px)",
                }}
              >
                {paginated.map((p, i) => (
                  <div
                    key={p.id}
                    style={{
                      animation: `shopFadeUp 0.5s ease ${i * 0.05}s both`,
                    }}
                  >
                    {view === "list" ? (
                      <ListCard
                        p={p}
                        wishlisted={wishlist.includes(p.id)}
                        onWishlist={toggleWish}
                      />
                    ) : (
                      <GridCard
                        p={p}
                        wishlisted={wishlist.includes(p.id)}
                        onWishlist={toggleWish}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <ShopPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={goPage}
              />
            )}

            {/* Results summary */}
            {!isLoading && paginated.length > 0 && (
              <p
                style={{
                  textAlign: "center",
                  fontSize: ".74rem",
                  color: mutedColor,
                  fontFamily: "'DM Sans',sans-serif",
                  marginTop: 20,
                }}
              >
                Showing{" "}
                <strong style={{ color: accentColor }}>
                  {(page - 1) * PER_PAGE + 1}–
                  {Math.min(page * PER_PAGE, filtered.length)}
                </strong>{" "}
                of <strong>{filtered.length}</strong> results
              </p>
            )}
          </div>
        </div>

        {/* Mobile drawer */}
        <MobileFiltersDrawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          filters={filters}
          onChange={handleFilter}
          onClear={handleClear}
          productCounts={productCounts}
        />

        <style>{`
          @media(max-width:1024px){
            #shop-layout { grid-template-columns: 240px 1fr !important; }
          }
          @media(max-width:860px){
            #shop-layout { grid-template-columns: 1fr !important; }
            #shop-sidebar { display: none !important; }
          }
          @media(max-width:640px){
            #shop-layout > div:last-child > div[style*="repeat(3"] {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media(max-width:480px){
            #shop-layout > div:last-child > div[style*="repeat(2"] {
              grid-template-columns: 1fr !important;
            }
            #shop-layout > div:last-child > div[style*="repeat(3"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
      <Footer />
    </>
  );
}
