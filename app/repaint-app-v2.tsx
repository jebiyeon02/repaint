"use client";

import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Heart,
  ImagePlus,
  Menu,
  MoreHorizontal,
  PackageCheck,
  Paintbrush,
  Plus,
  Search,
  Sparkles,
  Star,
  Upload,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  repaintApi,
  type ArtistProfile,
  type Reference,
  type RepaintRequest,
} from "../lib/repaint-api";

type Artist = {
  name: string;
  handle: string;
  intro: string;
  specialty: string;
  rating: string;
  reviews: number;
  slots: number;
  avatar: string;
};

const artists: Artist[] = [
  {
    name: "라일락 스튜디오",
    handle: "lilac.paint",
    intro: "원래 캐릭터의 인상을 살리는 섬세한 얼굴 리페인트",
    specialty: "넨도로이드 · 얼굴 전문",
    rating: "4.9",
    reviews: 48,
    slots: 2,
    avatar: "라",
  },
  {
    name: "모노 브러시",
    handle: "mono_brush",
    intro: "또렷한 색감과 선명한 작화풍 표현을 좋아해요",
    specialty: "미니 피규어 · 부분 도색",
    rating: "5.0",
    reviews: 31,
    slots: 1,
    avatar: "모",
  },
  {
    name: "유자 작업실",
    handle: "yuja.figure",
    intro: "따뜻한 피부톤과 은은한 그라데이션을 만듭니다",
    specialty: "스케일 피규어 · 전체 도색",
    rating: "4.8",
    reviews: 24,
    slots: 3,
    avatar: "유",
  },
  {
    name: "페일 블루",
    handle: "pale.blue",
    intro: "청량한 색감과 투명한 눈동자 표현이 주특기예요",
    specialty: "1/6 헤드 · 작가 스타일",
    rating: "4.9",
    reviews: 19,
    slots: 2,
    avatar: "페",
  },
];

const seedReferences: Reference[] = [
  {
    id: "ref-1",
    title: "보랏빛 눈동자와 부드러운 눈매",
    artist: "라일락 스튜디오",
    handle: "lilac.paint",
    board: "얼굴 표현",
    tags: ["얼굴", "눈동자", "파스텔"],
    image: "/og-v2.png",
    crop: "75% 40%",
    tone: "natural",
    size: "tall",
    likes: 328,
    price: "8만 원대",
  },
  {
    id: "ref-2",
    title: "원작 작화의 또렷한 색감 재현",
    artist: "모노 브러시",
    handle: "mono_brush",
    board: "원작 재현",
    tags: ["부분", "작화풍", "고채도"],
    image: "/og-v2.png",
    crop: "96% 36%",
    tone: "clear",
    size: "medium",
    likes: 214,
    price: "7만 원대",
  },
  {
    id: "ref-3",
    title: "살구빛 피부와 은은한 볼터치",
    artist: "유자 작업실",
    handle: "yuja.figure",
    board: "따뜻한 색감",
    tags: ["피부톤", "볼터치", "내추럴"],
    image: "/og-v2.png",
    crop: "84% 72%",
    tone: "warm",
    size: "short",
    likes: 182,
    price: "12만 원대",
  },
  {
    id: "ref-4",
    title: "차분한 그레이 헤어 리페인트",
    artist: "페일 블루",
    handle: "pale.blue",
    board: "헤어 컬러",
    tags: ["헤어", "그라데이션"],
    image: "/og-v2.png",
    crop: "66% 18%",
    tone: "cool",
    size: "medium",
    likes: 146,
    price: "6만 원대",
  },
  {
    id: "ref-5",
    title: "같은 조형, 완전히 달라진 인상",
    artist: "라일락 스튜디오",
    handle: "lilac.paint",
    board: "Before & After",
    tags: ["전후", "얼굴", "베스트"],
    image: "/og-v2.png",
    crop: "62% 50%",
    tone: "before",
    size: "short",
    likes: 491,
    price: "9만 원대",
  },
  {
    id: "ref-6",
    title: "작가에게 맡긴 자유로운 컬러",
    artist: "유자 작업실",
    handle: "yuja.figure",
    board: "작가 스타일",
    tags: ["전체", "오마카세", "컬러"],
    image: "/og-v2.png",
    crop: "100% 55%",
    tone: "vivid",
    size: "tall",
    likes: 267,
    price: "15만 원대",
  },
  {
    id: "ref-7",
    title: "눈매 선 정리와 하이라이트 추가",
    artist: "모노 브러시",
    handle: "mono_brush",
    board: "디테일",
    tags: ["눈매", "하이라이트"],
    image: "/og-v2.png",
    crop: "90% 42%",
    tone: "detail",
    size: "medium",
    likes: 119,
    price: "5만 원대",
  },
  {
    id: "ref-8",
    title: "낮은 채도의 빈티지 애니메이션풍",
    artist: "페일 블루",
    handle: "pale.blue",
    board: "무드 레퍼런스",
    tags: ["저채도", "빈티지"],
    image: "/og-v2.png",
    crop: "73% 58%",
    tone: "muted",
    size: "short",
    likes: 205,
    price: "10만 원대",
  },
];

const categories = [
  { label: "얼굴 리페인트", icon: CircleUserRound },
  { label: "헤어 리페인트", icon: Sparkles },
  { label: "부분 리페인트", icon: Paintbrush },
  { label: "전체 리페인트", icon: PackageCheck },
  { label: "작가 스타일", icon: Star },
];

const filters = ["전체", "얼굴", "눈동자", "헤어", "피부톤", "작화풍", "파스텔", "오마카세"];
const searchSuggestions = [
  "보랏빛 눈동자",
  "부드러운 애니메이션풍",
  "얼굴 리페인트",
  "헤어 리페인트",
  "넨도로이드",
  "라일락 스튜디오",
  "모노 브러시",
  "오마카세",
];

function getPriceValue(item: Reference) {
  return Number(item.price.match(/\d+/)?.[0] ?? 999);
}

function SearchSuggestions({
  query,
  onSelect,
}: {
  query: string;
  onSelect: (value: string) => void;
}) {
  const normalized = query.trim().toLowerCase();
  const suggestions = searchSuggestions
    .filter((item) => !normalized || item.toLowerCase().includes(normalized))
    .slice(0, 5);

  if (!suggestions.length) return null;

  return (
    <div className="search-suggestions" role="listbox" aria-label="검색어 추천">
      <small>추천 검색어</small>
      {suggestions.map((item) => (
        <button type="button" role="option" aria-selected={false} onMouseDown={(event) => event.preventDefault()} onClick={() => onSelect(item)} key={item}>
          <Search size={14} />
          <span>{item}</span>
        </button>
      ))}
    </div>
  );
}

function Dropdown({
  value,
  options,
  onChange,
  className = "",
  label,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  className?: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <div className={`filter-dropdown ${className}`.trim()} ref={rootRef}>
      <button
        type="button"
        className={open ? "dropdown-trigger open" : "dropdown-trigger"}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      >
        {value} <ChevronDown size={15} />
      </button>
      {open && (
        <div className="dropdown-menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option === value}
              className={option === value ? "selected" : ""}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              key={option}
            >
              {option}
              {option === value && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="RE:PAINT 홈">
      <span className="logo-symbol"><Paintbrush size={18} strokeWidth={2.6} /></span>
      <span>RE:<b>PAINT</b></span>
    </button>
  );
}

function Header({
  active,
  onNavigate,
  onUpload,
  onSearch,
}: {
  active: string;
  onNavigate: (view: string) => void;
  onUpload: () => void;
  onSearch: (query: string, filter?: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const move = (view: string) => {
    onNavigate(view);
    setMenuOpen(false);
  };
  const search = (event: FormEvent) => {
    event.preventDefault();
    onSearch(query);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-main page-width">
          <Logo onClick={() => move("home")} />
          <nav className={menuOpen ? "top-nav open" : "top-nav"} aria-label="주요 메뉴">
            <button className={active === "home" ? "active" : ""} onClick={() => move("home")}>홈</button>
            <button className={active === "discover" ? "active" : ""} onClick={() => move("discover")}>리페인터 찾기</button>
            <button className={active === "studio" ? "active" : ""} onClick={() => move("studio")}>작가 작업실</button>
            <button className={active === "requests" ? "active" : ""} onClick={() => move("requests")}>진행 중인 의뢰</button>
          </nav>
          <form className="header-search" onSubmit={search}>
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="작업 스타일이나 작가를 검색해보세요" />
            <SearchSuggestions query={query} onSelect={(value) => { setQuery(value); onSearch(value); }} />
          </form>
          <button className="upload-cta" onClick={onUpload}><Plus size={17} /> 작업 올리기</button>
          <button className="mobile-menu" onClick={() => setMenuOpen((value) => !value)} aria-label="메뉴">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="sub-nav">
        <div className="page-width">
          {["얼굴", "헤어", "부분 도색", "전체 도색", "넨도로이드", "스케일 피규어", "1/6 헤드", "작업 후기"].map((item) => (
            <button key={item} onClick={() => onSearch("", item.replace(" 도색", ""))}>{item}</button>
          ))}
        </div>
      </div>
    </>
  );
}

function ReferenceImage({ item }: { item: Reference }) {
  if (item.uploaded) {
    return <img src={item.image} alt={item.title} />;
  }
  return (
    <div
      className={`seed-image tone-${item.tone}`}
      style={{ backgroundImage: `url(${item.image})`, backgroundPosition: item.crop }}
      role="img"
      aria-label={item.title}
    />
  );
}

function ReferenceCard({
  item,
  onArtist,
  saved,
  onToggleSaved,
  onOpen,
}: {
  item: Reference;
  onArtist: (handle: string) => void;
  saved: boolean;
  onToggleSaved: (referenceId: string) => Promise<void>;
  onOpen?: (reference: Reference) => void;
}) {
  const [saving, setSaving] = useState(false);
  const toggleSaved = async () => {
    setSaving(true);
    try {
      await onToggleSaved(item.id);
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className={`reference-card size-${item.size}`}>
      <div className="reference-visual">
        {onOpen ? (
          <button type="button" className="reference-open" onClick={() => onOpen(item)} aria-label={`${item.title} 상세 보기`}>
            <ReferenceImage item={item} />
          </button>
        ) : <ReferenceImage item={item} />}
        <button
          className={saved ? "save-button saved" : "save-button"}
          onClick={toggleSaved}
          disabled={saving}
          aria-pressed={saved}
        >
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} /> {saving ? "저장 중" : saved ? "저장됨" : "저장"}
        </button>
        <span className="price-badge">{item.price}</span>
      </div>
      <div className="reference-copy">
        {onOpen ? (
          <button type="button" className="reference-title" onClick={() => onOpen(item)}>{item.title}</button>
        ) : (
          <h3>{item.title}</h3>
        )}
        <div className="reference-tags">{item.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
        <div className="reference-author">
          <button className="avatar small" onClick={() => onArtist(item.handle)} aria-label={`${item.artist} 작업실 보기`}>{item.artist.slice(0, 1)}</button>
          <button className="author-name" onClick={() => onArtist(item.handle)} aria-label={`${item.artist} 작업실 보기`}>
            <b>{item.artist}</b>
            <span>@{item.handle}</span>
          </button>
          <span className="like-count"><Heart size={14} fill="#ff6b6b" color="#ff6b6b" /> {item.likes + (saved ? 1 : 0)}</span>
        </div>
      </div>
    </article>
  );
}

function MasonryGrid({
  items,
  onArtist,
  savedIds,
  onToggleSaved,
  onOpen,
}: {
  items: Reference[];
  onArtist: (handle: string) => void;
  savedIds: string[];
  onToggleSaved: (referenceId: string) => Promise<void>;
  onOpen?: (reference: Reference) => void;
}) {
  return (
    <div className="masonry-grid">
      {items.map((item) => (
        <ReferenceCard
          item={item}
          onArtist={onArtist}
          saved={savedIds.includes(item.id)}
          onToggleSaved={onToggleSaved}
          onOpen={onOpen}
          key={item.id}
        />
      ))}
    </div>
  );
}

function Home({
  references,
  onDiscover,
  onArtist,
  onUpload,
  onOpenReference,
  savedIds,
  onToggleSaved,
}: {
  references: Reference[];
  onDiscover: (query?: string, filter?: string) => void;
  onArtist: (handle: string) => void;
  onUpload: () => void;
  onOpenReference: (reference: Reference) => void;
  savedIds: string[];
  onToggleSaved: (referenceId: string) => Promise<void>;
}) {
  const [activeFilter, setActiveFilter] = useState("전체");
  const [query, setQuery] = useState("");
  const visible = activeFilter === "전체"
    ? references
    : references.filter((item) => item.tags.includes(activeFilter));
  const search = (event: FormEvent) => {
    event.preventDefault();
    onDiscover(query);
  };
  const featuredReference = references.find((item) => item.id === "ref-5") ?? references[0];
  const openFeatured = () => featuredReference && onOpenReference(featuredReference);

  return (
    <main>
      <section className="home-hero page-width">
        <div className="hero-copy">
          <span className="hero-kicker">FIGURE REPAINT MARKETPLACE</span>
          <h1>내 피규어의 새로운 모습,<br /><b>취향부터 찾아보세요</b></h1>
          <p>마음에 드는 작업 사례를 저장하고<br />믿을 수 있는 리페인터에게 그대로 의뢰하세요.</p>
          <form className="hero-search" onSubmit={search}>
            <Search size={22} color="#35c5f0" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예: 보랏빛 눈동자, 부드러운 애니메이션풍" />
            <button type="submit">검색</button>
            <SearchSuggestions query={query} onSelect={(value) => { setQuery(value); onDiscover(value); }} />
          </form>
          <div className="quick-links">
            <button onClick={() => onDiscover()}>인기 작업 사례</button>
            <button onClick={() => onDiscover("", "접수 가능")}>지금 의뢰 가능</button>
            <button onClick={() => onDiscover("", "5만 원 이하")}>5만 원 이하</button>
          </div>
        </div>
        <div
          className="hero-board"
          role="button"
          tabIndex={0}
          aria-label="이번 주 인기 작업 상세 보기"
          onClick={openFeatured}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              openFeatured();
            }
          }}
        >
          <div className="hero-tile tile-main"><span>AFTER</span></div>
          <div className="hero-tile tile-top"><span>DETAIL</span></div>
          <div className="hero-tile tile-bottom"><span>COLOR</span></div>
          <div className="hero-note">
            <span className="note-avatar">라</span>
            <div><b>이번 주 인기 작업</b><small>라일락 스튜디오 · 얼굴 리페인트</small></div>
            <ChevronRight size={18} />
          </div>
        </div>
      </section>

      <section className="category-section page-width">
        <div className="category-grid">
          {categories.map(({ label, icon: Icon }, index) => (
            <button onClick={() => onDiscover("", label.replace(" 리페인트", "").replace("작가 스타일", "오마카세"))} key={label}>
              <span className={`category-icon icon-${index + 1}`}><Icon size={25} /></span>
              <b>{label}</b>
              <small>작업 보기</small>
            </button>
          ))}
        </div>
      </section>

      <section className="content-section page-width">
        <div className="section-title-row">
          <div>
            <h2>취향에 맞는 작업을 찾아보세요</h2>
            <p>마음에 드는 사례를 저장해두면 의뢰할 때 바로 보여줄 수 있어요.</p>
          </div>
          <button className="more-link" onClick={() => onDiscover()}>전체보기 <ChevronRight size={16} /></button>
        </div>
        <div className="chip-row">
          {filters.map((filter) => (
            <button className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>
          ))}
        </div>
        <MasonryGrid items={visible} onArtist={onArtist} savedIds={savedIds} onToggleSaved={onToggleSaved} onOpen={onOpenReference} />
      </section>

      <section className="artist-section">
        <div className="page-width">
          <div className="section-title-row">
            <div>
              <h2>요즘 인기 있는 리페인터</h2>
              <p>실제 작업과 후기를 확인하고 나와 맞는 작가를 찾아보세요.</p>
            </div>
            <button className="more-link" onClick={() => onDiscover()}>전체 리페인터 <ChevronRight size={16} /></button>
          </div>
          <div className="artist-list">
            {artists.map((artist) => (
              <article
                className="artist-profile-card"
                role="button"
                tabIndex={0}
                aria-label={`${artist.name} 작업실 보기`}
                onClick={() => onArtist(artist.handle)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onArtist(artist.handle);
                  }
                }}
                key={artist.handle}
              >
                <div className="profile-cover cover-art" />
                <div className="profile-body">
                  <span className="avatar">{artist.avatar}</span>
                  <div className="artist-status"><i /> 의뢰 {artist.slots}자리 남음</div>
                  <h3>{artist.name}</h3>
                  <p className="artist-handle">@{artist.handle}</p>
                  <p className="artist-intro">{artist.intro}</p>
                  <span className="artist-specialty">{artist.specialty}</span>
                  <div className="artist-rating"><Star size={14} fill="#ffd43b" color="#ffd43b" /><b>{artist.rating}</b><span>후기 {artist.reviews}</span></div>
                  <span className="artist-card-cta">작업실 보기</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="creator-banner page-width">
        <div>
          <span>RE:PAINT FOR ARTISTS</span>
          <h2>작업 사진이 흩어져 있나요?</h2>
          <p>나만의 작업실에 레퍼런스를 보드별로 모으고,<br />내 스타일을 찾는 의뢰자에게 보여주세요.</p>
          <button onClick={onUpload}><Upload size={18} /> 첫 작업 올리기</button>
        </div>
        <div className="banner-pins">
          <div /><div /><div />
        </div>
      </section>

      <section className="trust-strip">
        <div className="page-width">
          <div><Check size={21} /><span><b>검증된 포트폴리오</b><small>운영자가 작업 사례를 확인해요</small></span></div>
          <div><PackageCheck size={21} /><span><b>작업 범위 사전 확정</b><small>가격과 수정 범위를 먼저 정해요</small></span></div>
          <div><Clock3 size={21} /><span><b>단계별 진행 확인</b><small>수령부터 반환까지 확인해요</small></span></div>
        </div>
      </section>
    </main>
  );
}

function Discover({
  references,
  onArtist,
  initialQuery,
  initialPreset,
  onOpenReference,
  savedIds,
  onToggleSaved,
}: {
  references: Reference[];
  onArtist: (handle: string) => void;
  initialQuery: string;
  initialPreset: string;
  onOpenReference: (reference: Reference) => void;
  savedIds: string[];
  onToggleSaved: (referenceId: string) => Promise<void>;
}) {
  const presetIsFilter = filters.includes(initialPreset);
  const presetIsControl = ["5만 원 이하", "접수 가능"].includes(initialPreset);
  const [query, setQuery] = useState(initialQuery || (presetIsFilter || presetIsControl ? "" : initialPreset));
  const [activeFilter, setActiveFilter] = useState(presetIsFilter ? initialPreset : "전체");
  const [priceFilter, setPriceFilter] = useState(initialPreset === "5만 원 이하" ? "5만 원 이하" : "가격대");
  const [durationFilter, setDurationFilter] = useState("예상 기간");
  const [availabilityOnly, setAvailabilityOnly] = useState(initialPreset === "접수 가능");
  const [sort, setSort] = useState("인기순");
  const filtered = useMemo(() => {
    const result = references.filter((item, index) => {
      const text = `${item.title} ${item.artist} ${item.tags.join(" ")} ${item.board}`;
      const matchQuery = text.toLowerCase().includes(query.toLowerCase());
      const matchFilter = activeFilter === "전체" || item.tags.includes(activeFilter);
      const price = getPriceValue(item);
      const matchPrice =
        priceFilter === "가격대" ||
        (priceFilter === "5만 원 이하" && price <= 5) ||
        (priceFilter === "10만 원 이하" && price <= 10) ||
        (priceFilter === "10만 원 초과" && price > 10);
      const estimatedWeeks = (index % 4) + 1;
      const matchDuration =
        durationFilter === "예상 기간" ||
        (durationFilter === "2주 이내" && estimatedWeeks <= 2) ||
        (durationFilter === "4주 이내" && estimatedWeeks <= 4);
      const artist = artists.find((candidate) => candidate.handle === item.handle);
      const matchAvailability = !availabilityOnly || (artist?.slots ?? 0) > 0;
      return matchQuery && matchFilter && matchPrice && matchDuration && matchAvailability;
    });

    return result.sort((a, b) => {
      if (sort === "작업순") return `${a.artist}${a.title}`.localeCompare(`${b.artist}${b.title}`, "ko");
      if (sort === "최신순") return b.id.localeCompare(a.id);
      return b.likes - a.likes;
    });
  }, [references, query, activeFilter, priceFilter, durationFilter, availabilityOnly, sort]);

  return (
    <main className="discover-page page-width">
      <div className="discover-heading">
        <h1>리페인트 작업 둘러보기</h1>
        <p>실제 작업 사례에서 원하는 느낌을 먼저 찾아보세요.</p>
      </div>
      <div className="discover-tools">
        <div className="discover-search">
          <label><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="스타일, 부위, 작가명 검색" /></label>
          <SearchSuggestions query={query} onSelect={setQuery} />
        </div>
        <Dropdown value={priceFilter} options={["가격대", "5만 원 이하", "10만 원 이하", "10만 원 초과"]} onChange={setPriceFilter} label="가격대 필터" />
        <Dropdown value={durationFilter} options={["예상 기간", "2주 이내", "4주 이내"]} onChange={setDurationFilter} label="예상 기간 필터" />
        <Dropdown value={availabilityOnly ? "접수 가능만" : "접수 상태"} options={["접수 상태", "접수 가능만"]} onChange={(value) => setAvailabilityOnly(value === "접수 가능만")} label="접수 상태 필터" />
      </div>
      <div className="chip-row discover-chips">
        {filters.map((filter) => <button className={filter === activeFilter ? "active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>)}
      </div>
      <div className="result-count">
        <b>{filtered.length}</b>개의 작업 사례
        <Dropdown value={sort} options={["인기순", "작업순", "최신순"]} onChange={setSort} className="sort-dropdown" label="작업 정렬" />
      </div>
      {filtered.length ? <MasonryGrid items={filtered} onArtist={onArtist} savedIds={savedIds} onToggleSaved={onToggleSaved} onOpen={onOpenReference} /> : (
        <div className="empty-result"><Search size={36} /><h2>검색 결과가 없어요</h2><p>다른 스타일이나 부위로 다시 찾아보세요.</p></div>
      )}
    </main>
  );
}

function Studio({
  references,
  onUpload,
  savedIds,
  onToggleSaved,
  boards,
  profile,
  onCreateBoard,
  onEditProfile,
  onOpenReference,
  onArtist,
  isOwnStudio,
}: {
  references: Reference[];
  onUpload: () => void;
  savedIds: string[];
  onToggleSaved: (referenceId: string) => Promise<void>;
  boards: string[];
  profile: ArtistProfile;
  onCreateBoard: () => void;
  onEditProfile: () => void;
  onOpenReference: (reference: Reference) => void;
  onArtist: (handle: string) => void;
  isOwnStudio: boolean;
}) {
  const studioReferences = references.filter((item) => item.handle === profile.handle);
  const studioBoards = isOwnStudio ? boards : Array.from(new Set(studioReferences.map((item) => item.board)));
  const boardGroups = ["전체 작업", ...studioBoards];
  const [board, setBoard] = useState("전체 작업");
  const feedRef = useRef<HTMLDivElement>(null);
  const matchesBoard = (item: Reference, target: string) => {
    if (target === "전체 작업") return true;
    if (target === "얼굴 표현") return item.board === target || item.tags.some((tag) => ["얼굴", "눈동자", "눈매", "피부톤", "볼터치"].includes(tag));
    if (target === "원작 재현") return item.board === target || item.tags.some((tag) => ["작화풍", "원작", "고채도"].includes(tag));
    if (target === "컬러 레퍼런스") return /색감|컬러|헤어/.test(item.board) || item.tags.some((tag) => ["파스텔", "컬러", "저채도", "헤어", "그라데이션"].includes(tag));
    return item.board === target;
  };
  const visibleReferences = board === "전체 작업"
    ? studioReferences
    : studioReferences.filter((item) => matchesBoard(item, board));
  const selectBoard = (nextBoard: string) => {
    setBoard(nextBoard);
    window.requestAnimationFrame(() => feedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const boardCards = [
    ["얼굴 표현", "눈매·눈동자·볼터치"],
    ["원작 재현", "작화와 색감을 입체로"],
    ["컬러 레퍼런스", "좋아하는 색 조합"],
  ];

  return (
    <main className="studio-page">
      <section className="studio-profile page-width">
        <div className="studio-avatar">{profile.name.slice(0, 1)}</div>
        <div className="studio-copy">
          <div><h1>{profile.name}</h1><span className="verified-mark"><Check size={13} /> 인증 작가</span></div>
          <p>@{profile.handle} · {profile.intro}</p>
          <div className="studio-stats"><span><b>{studioReferences.length}</b> 작업</span><span><b>{studioBoards.length}</b> 보드</span><span><b>{studioReferences.reduce((sum, item) => sum + item.likes, 0)}</b> 저장</span></div>
        </div>
        {isOwnStudio && <button className="edit-profile" onClick={onEditProfile}>프로필 편집</button>}
      </section>
      <section className="studio-content page-width">
        <div className="studio-toolbar">
          <div className="board-tabs">
            {boardGroups.map((item) => <button className={board === item ? "active" : ""} onClick={() => selectBoard(item)} key={item}>{item}</button>)}
          </div>
          {isOwnStudio && <button className="studio-upload" onClick={onUpload}><Plus size={17} /> 새 작업 올리기</button>}
        </div>
        <div className="board-summary-grid">
          {boardCards.map(([title, description], index) => (
            <button className={`board-card board-${index + 1}${board === title ? " active" : ""}`} onClick={() => selectBoard(title)} key={title}>
              <div className="board-collage"><i /><i /><i /></div>
              <div><b>{title}</b><span>{description}</span><small>{studioReferences.filter((item) => matchesBoard(item, title)).length}개의 작업</small></div>
            </button>
          ))}
          {isOwnStudio && <button className="new-board" onClick={onCreateBoard}><Plus size={23} /><b>새 보드 만들기</b><span>레퍼런스를 주제별로 정리하세요</span></button>}
        </div>
        <div className="studio-feed-title" ref={feedRef}>
          <h2>{board === "전체 작업" ? "전체 작업 표현" : `${board} 작업 표현`}</h2>
          <span>작업을 누르면 사용한 표현과 태그를 자세히 볼 수 있어요.</span>
        </div>
        {visibleReferences.length ? (
          <MasonryGrid items={visibleReferences} onArtist={onArtist} savedIds={savedIds} onToggleSaved={onToggleSaved} onOpen={onOpenReference} />
        ) : (
          <button className="first-upload" onClick={isOwnStudio ? onUpload : undefined} disabled={!isOwnStudio}>
            <ImagePlus size={36} />
            <b>{board === "전체 작업" ? "아직 공개된 작업이 없어요" : "이 보드에는 아직 작업이 없어요"}</b>
            <span>{isOwnStudio ? "작업을 올리고 나만의 포트폴리오를 채워보세요." : "다른 보드의 작업을 둘러보세요."}</span>
          </button>
        )}
      </section>
    </main>
  );
}

function ReferenceDetailPage({
  reference,
  onBack,
  onArtist,
  onRequest,
}: {
  reference: Reference;
  onBack: () => void;
  onArtist: () => void;
  onRequest: () => void;
}) {
  return (
    <main className="detail-page page-width">
      <button className="page-back" onClick={onBack}><ArrowLeft size={17} /> 이전으로</button>
      <section className="reference-detail-page-card" aria-labelledby="reference-detail-title">
        <div className="detail-page-header">
          <span>{reference.board.toUpperCase()}</span>
          <h1 id="reference-detail-title">{reference.title}</h1>
        </div>
        <div className="reference-detail-body">
          <div className="reference-detail-image"><ReferenceImage item={reference} /></div>
          <div className="reference-detail-copy">
            <span className="reference-detail-artist">{reference.artist} · @{reference.handle}</span>
            <h3>작업 표현</h3>
            <p>{reference.description || `${reference.tags.join(", ")} 표현을 중심으로 캐릭터의 인상과 색감을 세밀하게 조정한 작업입니다.`}</p>
            <div className="reference-detail-tags">{reference.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
            <dl>
              <div><dt>보드</dt><dd>{reference.board}</dd></div>
              <div><dt>예상 가격</dt><dd>{reference.price}</dd></div>
            </dl>
            <div className="reference-detail-actions">
              <button type="button" onClick={onArtist}>작업실 보기</button>
              <button type="button" className="primary" onClick={onRequest}>이 작업으로 의뢰하기</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function UploadPage({
  onBack,
  onCreate,
  boards,
}: {
  onBack: () => void;
  onCreate: (reference: Reference) => Promise<void>;
  boards: string[];
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [fileName, setFileName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [board, setBoard] = useState(boards[0] ?? "얼굴 표현");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const readFile = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("이미지 파일만 올릴 수 있어요.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("이미지는 2MB 이하로 올려주세요.");
      return;
    }
    setError("");
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPreview(String(reader.result));
    reader.readAsDataURL(file);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!preview) {
      setError("작업 이미지를 먼저 추가해주세요.");
      return;
    }
    const reference: Reference = {
      id: `user-${Date.now()}`,
      title,
      description,
      artist: "라일락 스튜디오",
      handle: "lilac.paint",
      board,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 5),
      image: preview,
      crop: "50% 50%",
      tone: "natural",
      size: "medium",
      likes: 0,
      price: "가격 협의",
      uploaded: true,
    };
    try {
      setSubmitting(true);
      await onCreate(reference);
    } catch {
      setError("저장 공간이 부족해요. 더 작은 이미지를 사용해주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="form-page page-width">
      <button className="page-back" onClick={onBack}><ArrowLeft size={17} /> 이전으로</button>
      <section className="form-page-card" aria-labelledby="upload-title">
        <div className="detail-page-header">
          <span>ARTIST STUDIO</span>
          <h1 id="upload-title">새 작업 올리기</h1>
        </div>
        <form className="form-page-form" onSubmit={submit}>
          <div
            className={preview ? "drop-zone has-image" : "drop-zone"}
            onClick={() => fileRef.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              readFile(event.dataTransfer.files[0]);
            }}
          >
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(event) => readFile(event.target.files?.[0])} />
            {preview ? (
              <>
                <img src={preview} alt="업로드 미리보기" />
                <button type="button" className="replace-image">이미지 바꾸기</button>
              </>
            ) : (
              <>
                <span><ImagePlus size={30} /></span>
                <b>작업 이미지를 끌어다 놓으세요</b>
                <p>또는 클릭해서 파일 선택 · JPG, PNG, WEBP · 최대 2MB</p>
                <small>세로 이미지를 올리면 피드에서 더 돋보여요.</small>
              </>
            )}
          </div>
          {fileName && <p className="file-name"><Check size={13} /> {fileName}</p>}
          {error && <p className="form-error">{error}</p>}
          <div className="upload-fields">
            <label>
              작업 제목 <em>*</em>
              <input required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="예: 보랏빛 눈동자와 부드러운 눈매" />
            </label>
            <label>
              작업 설명
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="어떤 부분을 어떻게 표현했는지 알려주세요." />
            </label>
            <div className="field-row">
              <label>
                보드 <em>*</em>
                <select value={board} onChange={(event) => setBoard(event.target.value)}>
                  {boards.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>
                태그
                <input value={tags} onChange={(event) => setTags(event.target.value)} placeholder="눈동자, 파스텔, 얼굴" />
              </label>
            </div>
          </div>
          <div className="upload-actions">
            <button type="button" onClick={onBack}>취소</button>
            <button type="submit" className="publish-button" disabled={submitting}><Upload size={16} /> {submitting ? "공개 중..." : "작업 공개하기"}</button>
          </div>
        </form>
      </section>
    </main>
  );
}

function BoardModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (name: string) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    await onCreate(name.trim());
    setSubmitting(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="upload-modal compact-modal" role="dialog" aria-modal="true" aria-labelledby="board-title">
        <div className="modal-header">
          <div><span>ARTIST STUDIO</span><h2 id="board-title">새 보드 만들기</h2></div>
          <button onClick={onClose} aria-label="닫기"><X /></button>
        </div>
        <form onSubmit={submit}>
          <div className="upload-fields">
            <label>보드 이름 <em>*</em><input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="예: 따뜻한 색감" /></label>
          </div>
          <div className="upload-actions">
            <button type="button" onClick={onClose}>취소</button>
            <button type="submit" className="publish-button" disabled={submitting}>{submitting ? "만드는 중..." : "보드 만들기"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}

function ProfilePage({
  profile,
  onBack,
  onSave,
}: {
  profile: ArtistProfile;
  onBack: () => void;
  onSave: (profile: ArtistProfile) => Promise<void>;
}) {
  const [draft, setDraft] = useState(profile);
  const [submitting, setSubmitting] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    await onSave(draft);
    setSubmitting(false);
  };

  return (
    <main className="form-page page-width">
      <button className="page-back" onClick={onBack}><ArrowLeft size={17} /> 이전으로</button>
      <section className="form-page-card compact" aria-labelledby="profile-title">
        <div className="detail-page-header">
          <span>ARTIST STUDIO</span>
          <h1 id="profile-title">프로필 편집</h1>
        </div>
        <form className="form-page-form" onSubmit={submit}>
          <div className="upload-fields">
            <label>작업실 이름 <em>*</em><input required value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></label>
            <label>아이디 <em>*</em><input required value={draft.handle} onChange={(event) => setDraft({ ...draft, handle: event.target.value.replace(/^@/, "") })} /></label>
            <label>소개 <em>*</em><textarea required value={draft.intro} onChange={(event) => setDraft({ ...draft, intro: event.target.value })} /></label>
          </div>
          <div className="upload-actions">
            <button type="button" onClick={onBack}>취소</button>
            <button type="submit" className="publish-button" disabled={submitting}>{submitting ? "저장 중..." : "변경사항 저장"}</button>
          </div>
        </form>
      </section>
    </main>
  );
}

function RequestPage({
  onBack,
  onCreate,
  initialArtist,
}: {
  onBack: () => void;
  onCreate: (request: Omit<RepaintRequest, "id" | "status" | "createdAt">) => Promise<void>;
  initialArtist?: string;
}) {
  const [artist, setArtist] = useState(initialArtist ?? artists[0].name);
  const [service, setService] = useState("얼굴 리페인트");
  const [figure, setFigure] = useState("");
  const [budget, setBudget] = useState("10만 원 이하");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    await onCreate({ artist, service, figure, budget, message });
    setSubmitting(false);
  };

  return (
    <main className="form-page page-width">
      <button className="page-back" onClick={onBack}><ArrowLeft size={17} /> 이전으로</button>
      <section className="form-page-card" aria-labelledby="request-title">
        <div className="detail-page-header">
          <span>REPAINT REQUEST</span>
          <h1 id="request-title">견적·의뢰서 작성</h1>
        </div>
        <form className="form-page-form" onSubmit={submit}>
          <div className="upload-fields">
            <div className="field-row">
              <label>리페인터 <em>*</em><select value={artist} onChange={(event) => setArtist(event.target.value)}>{artists.map((item) => <option key={item.handle}>{item.name}</option>)}</select></label>
              <label>작업 종류 <em>*</em><select value={service} onChange={(event) => setService(event.target.value)}><option>얼굴 리페인트</option><option>헤어 리페인트</option><option>부분 리페인트</option><option>전체 리페인트</option></select></label>
            </div>
            <label>피규어 정보 <em>*</em><input required value={figure} onChange={(event) => setFigure(event.target.value)} placeholder="제품명, 크기, 재질 등을 적어주세요." /></label>
            <label>예산 <em>*</em><select value={budget} onChange={(event) => setBudget(event.target.value)}><option>5만 원 이하</option><option>10만 원 이하</option><option>15만 원 이하</option><option>가격 협의</option></select></label>
            <label>요청 내용 <em>*</em><textarea required value={message} onChange={(event) => setMessage(event.target.value)} placeholder="원하는 색감과 수정 범위를 알려주세요." /></label>
          </div>
          <div className="upload-actions">
            <button type="button" onClick={onBack}>취소</button>
            <button type="submit" className="publish-button" disabled={submitting}><ArrowRight size={16} /> {submitting ? "전송 중..." : "의뢰서 보내기"}</button>
          </div>
        </form>
      </section>
    </main>
  );
}

function RequestsPage({
  requests,
  onCreate,
}: {
  requests: RepaintRequest[];
  onCreate: () => void;
}) {
  return (
    <main className="requests-page page-width">
      <div className="requests-heading">
        <div><h1>진행 중인 의뢰</h1><p>견적 확인부터 작업 완료까지 진행 상황을 확인하세요.</p></div>
        <button className="studio-upload" onClick={onCreate}><Plus size={17} /> 새 의뢰 작성</button>
      </div>
      {requests.length ? (
        <div className="request-list">
          {requests.map((request) => (
            <article className="request-card" key={request.id}>
              <div className="request-card-top">
                <span className="request-status"><i /> {request.status}</span>
                <button aria-label="의뢰 메뉴"><MoreHorizontal size={18} /></button>
              </div>
              <div className="request-card-main">
                <span className="avatar small">{request.artist.slice(0, 1)}</span>
                <div><b>{request.artist}</b><strong>{request.service} · {request.figure}</strong><p>{request.message}</p></div>
                <span className="request-budget">{request.budget}</span>
              </div>
              <div className="request-progress" aria-label={`현재 단계: ${request.status}`}>
                {["견적 확인 중", "작업 일정 조율", "작업 중", "완료"].map((step) => {
                  const activeIndex = ["견적 확인 중", "작업 일정 조율", "작업 중", "완료"].indexOf(request.status);
                  const stepIndex = ["견적 확인 중", "작업 일정 조율", "작업 중", "완료"].indexOf(step);
                  return <span className={stepIndex <= activeIndex ? "active" : ""} key={step}><i />{step}</span>;
                })}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-result"><Clock3 size={36} /><h2>진행 중인 의뢰가 없어요</h2><p>마음에 드는 리페인터에게 첫 의뢰를 보내보세요.</p></div>
      )}
    </main>
  );
}

const guideCopy: Record<string, { title: string; description: string }> = {
  "작업 진행 방식": {
    title: "작업 진행 방식",
    description: "레퍼런스 선택 → 의뢰서 작성 → 견적 확인 → 일정 조율 → 작업 진행 → 완료 순서로 진행돼요.",
  },
  "수정 및 취소 정책": {
    title: "수정 및 취소 정책",
    description: "작업 시작 전에는 의뢰를 조정할 수 있고, 작업 시작 후에는 작가와 합의한 수정 범위와 일정이 적용돼요.",
  },
  "금지 대상 안내": {
    title: "금지 대상 안내",
    description: "타인의 작업물을 무단 복제하거나 권리를 침해하는 요청, 안전상 취급이 어려운 물품은 의뢰할 수 없어요.",
  },
};

function GuidePage({ guide, onBack }: { guide: string; onBack: () => void }) {
  const content = guideCopy[guide];
  if (!content) return null;
  return (
    <main className="guide-page page-width">
      <button className="page-back" onClick={onBack}><ArrowLeft size={17} /> 이전으로</button>
      <section className="guide-page-card" aria-labelledby="guide-title">
        <div className="detail-page-header">
          <span>RE:PAINT GUIDE</span>
          <h1 id="guide-title">{content.title}</h1>
        </div>
        <div className="guide-page-body">
          <p>{content.description}</p>
        </div>
      </section>
    </main>
  );
}

function Footer({ onNavigate, onGuide }: { onNavigate: (view: string) => void; onGuide: (guide: string) => void }) {
  return (
    <footer>
      <div className="footer-grid page-width">
        <div className="footer-brand"><Logo onClick={() => onNavigate("home")} /><p>피규어 리페인트, 누구에게 맡겨야 할지 고민될 때.</p></div>
        <div><b>서비스</b><button onClick={() => onNavigate("discover")}>리페인터 찾기</button><button onClick={() => onNavigate("request")}>리페인트 요청</button><button onClick={() => onNavigate("studio")}>작가 작업실</button></div>
        <div><b>이용 안내</b>{Object.keys(guideCopy).map((guide) => <button onClick={() => onGuide(guide)} key={guide}>{guide}</button>)}</div>
        <div><b>고객센터</b><strong>평일 10:00–18:00</strong><span>help@repaint.kr</span></div>
      </div>
      <div className="footer-bottom page-width">© 2026 RE:PAINT · Terms · Privacy</div>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [boardOpen, setBoardOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState("");
  const [detailReturnView, setDetailReturnView] = useState("home");
  const [guideReturnView, setGuideReturnView] = useState("home");
  const [formReturnView, setFormReturnView] = useState("home");
  const [selectedReference, setSelectedReference] = useState<Reference | null>(null);
  const [selectedArtistHandle, setSelectedArtistHandle] = useState("lilac.paint");
  const [userReferences, setUserReferences] = useState<Reference[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [boards, setBoards] = useState(["얼굴 표현", "원작 재현", "컬러 레퍼런스", "Before & After"]);
  const [profile, setProfile] = useState<ArtistProfile>({
    name: "라일락 스튜디오",
    handle: "lilac.paint",
    intro: "캐릭터의 원래 인상을 살리는 섬세한 얼굴 리페인트",
  });
  const [requests, setRequests] = useState<RepaintRequest[]>([]);
  const [discoverQuery, setDiscoverQuery] = useState("");
  const [discoverPreset, setDiscoverPreset] = useState("");

  useEffect(() => {
    let active = true;
    repaintApi.getWorkspace().then((workspace) => {
      if (!active) return;
      setUserReferences(workspace.uploadedReferences);
      setSavedIds(workspace.savedReferenceIds);
      setBoards(workspace.boards);
      setProfile(workspace.profile);
      setRequests(workspace.requests);
    });
    return () => {
      active = false;
    };
  }, []);

  const references = [...userReferences, ...seedReferences];
  const navigate = (next: string) => {
    setSelectedReference(null);
    setGuideOpen("");
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openReference = (reference: Reference) => {
    setDetailReturnView(view === "reference" ? "home" : view);
    setSelectedReference(reference);
    setView("reference");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openUpload = () => {
    setFormReturnView(view === "upload" ? "studio" : view);
    setView("upload");
    window.scrollTo({ top: 0 });
  };
  const openProfile = () => {
    setFormReturnView(view === "profile-edit" ? "studio" : view);
    setView("profile-edit");
    window.scrollTo({ top: 0 });
  };
  const openRequest = () => {
    setFormReturnView(view === "request-form" ? "home" : view);
    setView("request-form");
    window.scrollTo({ top: 0 });
  };
  const returnFromForm = () => {
    setView(formReturnView);
    window.scrollTo({ top: 0 });
  };
  const openArtist = (handle: string) => {
    setSelectedArtistHandle(handle);
    setSelectedReference(null);
    setGuideOpen("");
    setView("studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const navigateMain = (next: string) => {
    if (next === "studio") {
      openArtist(profile.handle);
      return;
    }
    if (next === "request") {
      openRequest();
      return;
    }
    navigate(next);
  };
  const openGuide = (guide: string) => {
    setGuideReturnView(view === "guide" ? "home" : view);
    setGuideOpen(guide);
    setView("guide");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const discover = (query = "", preset = "") => {
    setDiscoverQuery(query);
    setDiscoverPreset(preset);
    navigate("discover");
  };
  const toggleSaved = async (referenceId: string) => {
    const next = await repaintApi.toggleSavedReference(referenceId);
    setSavedIds(next);
  };
  const addReference = async (reference: Reference) => {
    const prepared = { ...reference, artist: profile.name, handle: profile.handle };
    await repaintApi.createReference(prepared);
    setUserReferences((current) => [prepared, ...current]);
    setSelectedArtistHandle(profile.handle);
    setView("studio");
  };
  const createBoard = async (name: string) => {
    const next = await repaintApi.createBoard(name);
    setBoards(next);
  };
  const saveProfile = async (next: ArtistProfile) => {
    const saved = await repaintApi.updateProfile(next);
    setProfile(saved);
    setSelectedArtistHandle(saved.handle);
    setView("studio");
    window.scrollTo({ top: 0 });
  };
  const createRequest = async (input: Omit<RepaintRequest, "id" | "status" | "createdAt">) => {
    const request = await repaintApi.createRequest(input);
    setRequests((current) => [request, ...current]);
    setSelectedReference(null);
    setView("requests");
    window.scrollTo({ top: 0 });
  };
  const listedArtist = artists.find((artist) => artist.handle === selectedArtistHandle);
  const studioProfile: ArtistProfile = listedArtist
    ? { name: listedArtist.name, handle: listedArtist.handle, intro: listedArtist.intro }
    : profile;
  const isOwnStudio = selectedArtistHandle === profile.handle || selectedArtistHandle === "lilac.paint";

  return (
    <>
      <Header active={view} onNavigate={navigateMain} onUpload={openUpload} onSearch={discover} />
      {view === "home" && (
        <Home
          references={references}
          onDiscover={discover}
          onArtist={openArtist}
          onUpload={openUpload}
          onOpenReference={openReference}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
        />
      )}
      {view === "discover" && (
        <Discover
          references={references}
          onArtist={openArtist}
          initialQuery={discoverQuery}
          initialPreset={discoverPreset}
          onOpenReference={openReference}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
        />
      )}
      {view === "studio" && (
        <Studio
          key={selectedArtistHandle}
          references={references}
          onUpload={openUpload}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
          boards={boards}
          profile={studioProfile}
          onCreateBoard={() => setBoardOpen(true)}
          onEditProfile={openProfile}
          onOpenReference={openReference}
          onArtist={openArtist}
          isOwnStudio={isOwnStudio}
        />
      )}
      {view === "requests" && <RequestsPage requests={requests} onCreate={openRequest} />}
      {view === "upload" && <UploadPage onBack={returnFromForm} onCreate={addReference} boards={boards} />}
      {view === "profile-edit" && <ProfilePage profile={profile} onBack={returnFromForm} onSave={saveProfile} />}
      {view === "request-form" && <RequestPage initialArtist={selectedReference?.artist} onBack={returnFromForm} onCreate={createRequest} />}
      {view === "reference" && selectedReference && (
        <ReferenceDetailPage
          reference={selectedReference}
          onBack={() => navigate(detailReturnView)}
          onArtist={() => openArtist(selectedReference.handle)}
          onRequest={openRequest}
        />
      )}
      {view === "guide" && guideOpen && <GuidePage guide={guideOpen} onBack={() => navigate(guideReturnView)} />}
      <Footer onNavigate={navigateMain} onGuide={openGuide} />
      {boardOpen && <BoardModal onClose={() => setBoardOpen(false)} onCreate={createBoard} />}
    </>
  );
}
