"use client";

import {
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

type Reference = {
  id: string;
  title: string;
  artist: string;
  handle: string;
  board: string;
  tags: string[];
  image: string;
  crop: string;
  tone: string;
  size: "short" | "medium" | "tall";
  likes: number;
  price: string;
  uploaded?: boolean;
};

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
}: {
  active: string;
  onNavigate: (view: string) => void;
  onUpload: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const move = (view: string) => {
    onNavigate(view);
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
            <button onClick={() => move("home")}>진행 중인 의뢰</button>
          </nav>
          <label className="header-search">
            <Search size={18} />
            <input placeholder="작업 스타일이나 작가를 검색해보세요" />
          </label>
          <button className="upload-cta" onClick={onUpload}><Plus size={17} /> 작업 올리기</button>
          <button className="mobile-menu" onClick={() => setMenuOpen((value) => !value)} aria-label="메뉴">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="sub-nav">
        <div className="page-width">
          {["얼굴", "헤어", "부분 도색", "전체 도색", "넨도로이드", "스케일 피규어", "1/6 헤드", "작업 후기"].map((item) => (
            <button key={item} onClick={() => move("discover")}>{item}</button>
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
}: {
  item: Reference;
  onArtist: () => void;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <article className={`reference-card size-${item.size}`}>
      <div className="reference-visual">
        <ReferenceImage item={item} />
        <button className={liked ? "save-button saved" : "save-button"} onClick={() => setLiked((value) => !value)}>
          <Bookmark size={17} fill={liked ? "currentColor" : "none"} /> {liked ? "저장됨" : "저장"}
        </button>
        <span className="price-badge">{item.price}</span>
      </div>
      <div className="reference-copy">
        <h3>{item.title}</h3>
        <div className="reference-tags">{item.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
        <div className="reference-author">
          <button className="avatar small" onClick={onArtist}>{item.artist.slice(0, 1)}</button>
          <button className="author-name" onClick={onArtist}>
            <b>{item.artist}</b>
            <span>@{item.handle}</span>
          </button>
          <span className="like-count"><Heart size={14} fill="#ff6b6b" color="#ff6b6b" /> {item.likes + (liked ? 1 : 0)}</span>
        </div>
      </div>
    </article>
  );
}

function MasonryGrid({ items, onArtist }: { items: Reference[]; onArtist: () => void }) {
  return (
    <div className="masonry-grid">
      {items.map((item) => <ReferenceCard item={item} onArtist={onArtist} key={item.id} />)}
    </div>
  );
}

function Home({
  references,
  onDiscover,
  onArtist,
  onUpload,
}: {
  references: Reference[];
  onDiscover: () => void;
  onArtist: () => void;
  onUpload: () => void;
}) {
  const [activeFilter, setActiveFilter] = useState("전체");
  const visible = activeFilter === "전체"
    ? references
    : references.filter((item) => item.tags.includes(activeFilter));

  return (
    <main>
      <section className="home-hero page-width">
        <div className="hero-copy">
          <span className="hero-kicker">FIGURE REPAINT MARKETPLACE</span>
          <h1>내 피규어의 새로운 모습,<br /><b>취향부터 찾아보세요</b></h1>
          <p>마음에 드는 작업 사례를 저장하고<br />믿을 수 있는 리페인터에게 그대로 의뢰하세요.</p>
          <label className="hero-search">
            <Search size={22} color="#35c5f0" />
            <input placeholder="예: 보랏빛 눈동자, 부드러운 애니메이션풍" />
            <button onClick={onDiscover}>검색</button>
          </label>
          <div className="quick-links">
            <button onClick={onDiscover}>인기 작업 사례</button>
            <button onClick={onDiscover}>지금 의뢰 가능</button>
            <button onClick={onDiscover}>5만 원 이하</button>
          </div>
        </div>
        <div className="hero-board" aria-label="인기 리페인트 작업 미리보기">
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
            <button onClick={onDiscover} key={label}>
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
          <button className="more-link" onClick={onDiscover}>전체보기 <ChevronRight size={16} /></button>
        </div>
        <div className="chip-row">
          {filters.map((filter) => (
            <button className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>
          ))}
        </div>
        <MasonryGrid items={visible} onArtist={onArtist} />
      </section>

      <section className="artist-section">
        <div className="page-width">
          <div className="section-title-row">
            <div>
              <h2>요즘 인기 있는 리페인터</h2>
              <p>실제 작업과 후기를 확인하고 나와 맞는 작가를 찾아보세요.</p>
            </div>
            <button className="more-link" onClick={onDiscover}>전체 리페인터 <ChevronRight size={16} /></button>
          </div>
          <div className="artist-list">
            {artists.map((artist) => (
              <article className="artist-profile-card" key={artist.handle}>
                <div className="profile-cover cover-art" />
                <div className="profile-body">
                  <span className="avatar">{artist.avatar}</span>
                  <div className="artist-status"><i /> 의뢰 {artist.slots}자리 남음</div>
                  <h3>{artist.name}</h3>
                  <p className="artist-handle">@{artist.handle}</p>
                  <p className="artist-intro">{artist.intro}</p>
                  <span className="artist-specialty">{artist.specialty}</span>
                  <div className="artist-rating"><Star size={14} fill="#ffd43b" color="#ffd43b" /><b>{artist.rating}</b><span>후기 {artist.reviews}</span></div>
                  <button onClick={onArtist}>작업실 보기</button>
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
}: {
  references: Reference[];
  onArtist: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("전체");
  const filtered = useMemo(() => references.filter((item) => {
    const text = `${item.title} ${item.artist} ${item.tags.join(" ")}`;
    const matchQuery = text.toLowerCase().includes(query.toLowerCase());
    const matchFilter = activeFilter === "전체" || item.tags.includes(activeFilter);
    return matchQuery && matchFilter;
  }), [references, query, activeFilter]);

  return (
    <main className="discover-page page-width">
      <div className="discover-heading">
        <h1>리페인트 작업 둘러보기</h1>
        <p>실제 작업 사례에서 원하는 느낌을 먼저 찾아보세요.</p>
      </div>
      <div className="discover-tools">
        <label><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="스타일, 부위, 작가명 검색" /></label>
        <button>가격대 <ChevronDown size={15} /></button>
        <button>예상 기간 <ChevronDown size={15} /></button>
        <button>접수 가능 <ChevronDown size={15} /></button>
      </div>
      <div className="chip-row discover-chips">
        {filters.map((filter) => <button className={filter === activeFilter ? "active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>)}
      </div>
      <div className="result-count"><b>{filtered.length}</b>개의 작업 사례 <span>인기순 <ChevronDown size={14} /></span></div>
      {filtered.length ? <MasonryGrid items={filtered} onArtist={onArtist} /> : (
        <div className="empty-result"><Search size={36} /><h2>검색 결과가 없어요</h2><p>다른 스타일이나 부위로 다시 찾아보세요.</p></div>
      )}
    </main>
  );
}

function Studio({
  references,
  onUpload,
}: {
  references: Reference[];
  onUpload: () => void;
}) {
  const myReferences = references.filter((item) => item.uploaded);
  const boardGroups = ["전체 작업", "얼굴 표현", "원작 재현", "컬러 레퍼런스"];
  const [board, setBoard] = useState("전체 작업");

  return (
    <main className="studio-page">
      <section className="studio-profile page-width">
        <div className="studio-avatar">라</div>
        <div className="studio-copy">
          <div><h1>라일락 스튜디오</h1><span className="verified-mark"><Check size={13} /> 인증 작가</span></div>
          <p>@lilac.paint · 캐릭터의 원래 인상을 살리는 섬세한 얼굴 리페인트</p>
          <div className="studio-stats"><span><b>{8 + myReferences.length}</b> 작업</span><span><b>4</b> 보드</span><span><b>328</b> 저장</span></div>
        </div>
        <button className="edit-profile">프로필 편집</button>
      </section>
      <section className="studio-content page-width">
        <div className="studio-toolbar">
          <div className="board-tabs">
            {boardGroups.map((item) => <button className={board === item ? "active" : ""} onClick={() => setBoard(item)} key={item}>{item}</button>)}
          </div>
          <button className="studio-upload" onClick={onUpload}><Plus size={17} /> 새 작업 올리기</button>
        </div>
        <div className="board-summary-grid">
          {[
            ["얼굴 표현", "눈매·눈동자·볼터치", 5],
            ["원작 재현", "작화와 색감을 입체로", 3],
            ["컬러 레퍼런스", "좋아하는 색 조합", myReferences.length],
          ].map(([title, description, count], index) => (
            <article className={`board-card board-${index + 1}`} key={String(title)}>
              <div className="board-collage"><i /><i /><i /></div>
              <div><b>{title}</b><span>{description}</span><small>{count}개의 작업</small></div>
            </article>
          ))}
          <button className="new-board"><Plus size={23} /><b>새 보드 만들기</b><span>레퍼런스를 주제별로 정리하세요</span></button>
        </div>
        <div className="studio-feed-title">
          <h2>최근 올린 작업</h2>
          <span>내 작업은 이 기기에 안전하게 저장돼요.</span>
        </div>
        {myReferences.length ? <MasonryGrid items={myReferences} onArtist={() => {}} /> : (
          <button className="first-upload" onClick={onUpload}>
            <ImagePlus size={36} />
            <b>아직 직접 올린 작업이 없어요</b>
            <span>첫 작업을 올리고 나만의 포트폴리오를 시작해보세요.</span>
          </button>
        )}
      </section>
    </main>
  );
}

function UploadModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (reference: Reference) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [fileName, setFileName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [board, setBoard] = useState("얼굴 표현");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");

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

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!preview) {
      setError("작업 이미지를 먼저 추가해주세요.");
      return;
    }
    const reference: Reference = {
      id: `user-${Date.now()}`,
      title,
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
      onCreate(reference);
      onClose();
    } catch {
      setError("저장 공간이 부족해요. 더 작은 이미지를 사용해주세요.");
    }
  };

  return (
    <div className="modal-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="upload-modal" role="dialog" aria-modal="true" aria-labelledby="upload-title">
        <div className="modal-header">
          <div><span>ARTIST STUDIO</span><h2 id="upload-title">새 작업 올리기</h2></div>
          <button onClick={onClose} aria-label="닫기"><X /></button>
        </div>
        <form onSubmit={submit}>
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
                  <option>얼굴 표현</option>
                  <option>원작 재현</option>
                  <option>컬러 레퍼런스</option>
                  <option>Before & After</option>
                </select>
              </label>
              <label>
                태그
                <input value={tags} onChange={(event) => setTags(event.target.value)} placeholder="눈동자, 파스텔, 얼굴" />
              </label>
            </div>
          </div>
          <div className="upload-actions">
            <button type="button" onClick={onClose}>취소</button>
            <button type="submit" className="publish-button"><Upload size={16} /> 작업 공개하기</button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <footer>
      <div className="footer-grid page-width">
        <div className="footer-brand"><Logo onClick={() => onNavigate("home")} /><p>피규어 리페인트, 누구에게 맡겨야 할지 고민될 때.</p></div>
        <div><b>서비스</b><button onClick={() => onNavigate("discover")}>리페인터 찾기</button><button onClick={() => onNavigate("home")}>리페인트 요청</button><button onClick={() => onNavigate("studio")}>작가 작업실</button></div>
        <div><b>이용 안내</b><button>작업 진행 방식</button><button>수정 및 취소 정책</button><button>금지 대상 안내</button></div>
        <div><b>고객센터</b><strong>평일 10:00–18:00</strong><span>help@repaint.kr</span></div>
      </div>
      <div className="footer-bottom page-width">© 2026 RE:PAINT · Terms · Privacy</div>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [userReferences, setUserReferences] = useState<Reference[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("repaint-artist-references");
      if (stored) setUserReferences(JSON.parse(stored));
    } catch {
      window.localStorage.removeItem("repaint-artist-references");
    }
  }, []);

  const references = [...userReferences, ...seedReferences];
  const navigate = (next: string) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const addReference = (reference: Reference) => {
    const next = [reference, ...userReferences];
    window.localStorage.setItem("repaint-artist-references", JSON.stringify(next));
    setUserReferences(next);
    setView("studio");
  };

  return (
    <>
      <Header active={view} onNavigate={navigate} onUpload={() => setUploadOpen(true)} />
      {view === "home" && <Home references={references} onDiscover={() => navigate("discover")} onArtist={() => navigate("studio")} onUpload={() => setUploadOpen(true)} />}
      {view === "discover" && <Discover references={references} onArtist={() => navigate("studio")} />}
      {view === "studio" && <Studio references={references} onUpload={() => setUploadOpen(true)} />}
      <Footer onNavigate={navigate} />
      {uploadOpen && <UploadModal onClose={() => setUploadOpen(false)} onCreate={addReference} />}
    </>
  );
}
