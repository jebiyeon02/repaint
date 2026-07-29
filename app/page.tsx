"use client";

import { FormEvent, useMemo, useState } from "react";

type Artist = {
  id: number;
  name: string;
  handle: string;
  specialty: string;
  description: string;
  figureTypes: string[];
  tags: string[];
  price: string;
  duration: string;
  slots: number;
  rating: string;
  reviews: number;
  crop: string;
  tone: string;
};

const artists: Artist[] = [
  {
    id: 1,
    name: "라일락 스튜디오",
    handle: "lilac.paint",
    specialty: "섬세한 눈매와 투명한 피부 표현",
    description:
      "캐릭터의 인상을 해치지 않으면서 눈동자와 피부 표현을 섬세하게 다듬습니다.",
    figureTypes: ["넨도로이드", "스케일 피규어"],
    tags: ["얼굴 리페인트", "애니메이션풍"],
    price: "70,000원부터",
    duration: "3–4주",
    slots: 2,
    rating: "4.9",
    reviews: 48,
    crop: "70% 42%",
    tone: "lilac",
  },
  {
    id: 2,
    name: "모노 브러시",
    handle: "mono_brush",
    specialty: "선명한 색감의 작화풍 리페인트",
    description:
      "원작의 선과 색을 입체로 옮기는 작업을 좋아합니다. 헤어와 얼굴 부분 작업에 강합니다.",
    figureTypes: ["넨도로이드", "미니 피규어"],
    tags: ["부분 리페인트", "작화 재현"],
    price: "55,000원부터",
    duration: "2–3주",
    slots: 1,
    rating: "5.0",
    reviews: 31,
    crop: "96% 48%",
    tone: "sage",
  },
  {
    id: 3,
    name: "유자 작업실",
    handle: "yuja.figure",
    specialty: "따뜻하고 부드러운 작가 스타일",
    description:
      "은은한 볼터치와 자연스러운 그라데이션으로 편안한 분위기를 만듭니다.",
    figureTypes: ["스케일 피규어", "1/6 헤드"],
    tags: ["전체 리페인트", "작가 스타일"],
    price: "120,000원부터",
    duration: "4–6주",
    slots: 3,
    rating: "4.8",
    reviews: 24,
    crop: "83% 75%",
    tone: "peach",
  },
];

const styles = [
  { label: "또렷한 애니메이션풍", mark: "A", className: "style-coral" },
  { label: "부드러운 파스텔톤", mark: "P", className: "style-lilac" },
  { label: "원작 작화 재현", mark: "原", className: "style-sage" },
  { label: "자유로운 작가 스타일", mark: "✦", className: "style-plum" },
];

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="리페인트 홈으로">
      <span className="logo-mark">R</span>
      <span>RE:<b>PAINT</b></span>
    </button>
  );
}

function Header({
  onHome,
  onBrowse,
  onRequest,
  active,
}: {
  onHome: () => void;
  onBrowse: () => void;
  onRequest: () => void;
  active: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo onClick={onHome} />
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="주요 메뉴">
          <button className={active === "browse" ? "active" : ""} onClick={() => { onBrowse(); setMenuOpen(false); }}>
            작업자 둘러보기
          </button>
          <button onClick={() => { onRequest(); setMenuOpen(false); }}>리페인트 요청하기</button>
          <button onClick={() => setMenuOpen(false)}>진행 중인 의뢰</button>
        </nav>
        <div className="header-actions">
          <button className="login-button">로그인</button>
          <button className="artist-button">작업자로 시작하기</button>
        </div>
        <button
          className="menu-button"
          aria-label="메뉴 열기"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function BeforeAfter({
  crop = "82% 48%",
  compact = false,
}: {
  crop?: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "ba-image compact" : "ba-image"}>
      <div className="ba-half before" style={{ backgroundPosition: crop }}>
        <span>BEFORE</span>
      </div>
      <div className="ba-half after" style={{ backgroundPosition: crop }}>
        <span>AFTER</span>
      </div>
      <div className="ba-divider"><i>›</i></div>
    </div>
  );
}

function ArtistCard({
  artist,
  onSelect,
}: {
  artist: Artist;
  onSelect: (artist: Artist) => void;
}) {
  return (
    <article className="artist-card" onClick={() => onSelect(artist)}>
      <button className="favorite" aria-label={`${artist.name} 찜하기`}>♡</button>
      <BeforeAfter crop={artist.crop} compact />
      <div className="artist-card-body">
        <div className="card-title-row">
          <div>
            <p className="eyebrow">VERIFIED REPAINTER</p>
            <h3>{artist.name}</h3>
          </div>
          <span className="rating">★ {artist.rating} <small>({artist.reviews})</small></span>
        </div>
        <p className="specialty">{artist.specialty}</p>
        <div className="tag-row">
          {artist.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="artist-meta">
          <div><small>작업 금액</small><strong>{artist.price}</strong></div>
          <div><small>예상 기간</small><strong>{artist.duration}</strong></div>
        </div>
        <div className="slot-row">
          <span className="status-dot" />
          지금 의뢰 가능 · <b>{artist.slots}자리 남음</b>
          <span className="arrow">→</span>
        </div>
      </div>
    </article>
  );
}

function RequestModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedAreas, setSelectedAreas] = useState<string[]>(["얼굴"]);
  const [submitted, setSubmitted] = useState(false);
  const [figureName, setFigureName] = useState("");

  const areas = ["얼굴", "머리", "피부", "의상", "전체"];
  const toggleArea = (area: string) => {
    setSelectedAreas((current) =>
      current.includes(area) ? current.filter((item) => item !== area) : [...current, area],
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (step < 3) setStep((current) => current + 1);
    else setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="request-modal" role="dialog" aria-modal="true" aria-labelledby="request-title">
        <button className="modal-close" onClick={onClose} aria-label="닫기">×</button>
        {submitted ? (
          <div className="success-state">
            <div className="success-mark">✓</div>
            <p className="eyebrow">REQUEST SAVED</p>
            <h2>의뢰 준비가 완료됐어요</h2>
            <p>
              {figureName || "피규어"}에 잘 맞는 리페인터를 찾을 수 있도록 요청 내용을 정리해 두었습니다.
              검토 후 알림으로 안내해 드릴게요.
            </p>
            <button className="primary-button" onClick={onClose}>홈으로 돌아가기</button>
          </div>
        ) : (
          <>
            <div className="modal-heading">
              <div>
                <p className="eyebrow">REPAINT REQUEST</p>
                <h2 id="request-title">리페인트 요청서</h2>
              </div>
              <span>{step} / 3</span>
            </div>
            <div className="progress-track"><i style={{ width: `${step * 33.333}%` }} /></div>
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="form-step">
                  <h3>어떤 피규어인가요?</h3>
                  <p>정확한 견적을 위해 기본 정보를 알려주세요.</p>
                  <label>
                    피규어 이름
                    <input required value={figureName} onChange={(event) => setFigureName(event.target.value)} placeholder="예: 넨도로이드 하츠네 미쿠 2.0" />
                  </label>
                  <div className="form-grid">
                    <label>
                      제조사
                      <input required placeholder="예: 굿스마일컴퍼니" />
                    </label>
                    <label>
                      종류 및 크기
                      <select defaultValue="">
                        <option value="" disabled>선택해 주세요</option>
                        <option>넨도로이드</option>
                        <option>미니 피규어</option>
                        <option>스케일 피규어</option>
                        <option>1/6 헤드</option>
                      </select>
                    </label>
                  </div>
                  <label className="check-line"><input type="checkbox" required /> 정품 피규어이며, 가품·리캐스트가 아닙니다.</label>
                </div>
              )}
              {step === 2 && (
                <div className="form-step">
                  <h3>어디를 바꾸고 싶나요?</h3>
                  <p>여러 부위를 선택할 수 있어요. 조형이나 파손 수리는 진행하지 않습니다.</p>
                  <div className="area-grid">
                    {areas.map((area) => (
                      <button
                        type="button"
                        className={selectedAreas.includes(area) ? "selected" : ""}
                        onClick={() => toggleArea(area)}
                        key={area}
                      >
                        <span>{selectedAreas.includes(area) ? "✓" : "+"}</span>{area}
                      </button>
                    ))}
                  </div>
                  <label>
                    원하는 변경 내용
                    <textarea required placeholder="예: 눈동자를 보랏빛으로 바꾸고 눈매를 조금 더 부드럽게, 볼터치를 추가하고 싶어요." />
                  </label>
                </div>
              )}
              {step === 3 && (
                <div className="form-step">
                  <h3>예산과 작업 방식을 정해볼까요?</h3>
                  <p>확정 금액과 일정은 작업자와 최종 합의 후 결정됩니다.</p>
                  <div className="form-grid">
                    <label>
                      희망 예산
                      <select defaultValue="10">
                        <option value="7">7만 원 이하</option>
                        <option value="10">7–10만 원</option>
                        <option value="15">10–15만 원</option>
                        <option value="20">15만 원 이상</option>
                      </select>
                    </label>
                    <label>
                      희망 완료 시기
                      <input type="date" required />
                    </label>
                  </div>
                  <div className="method-options">
                    <label>
                      <input type="radio" name="method" defaultChecked />
                      <span><b>원하는 모습대로 함께 만들기</b><small>중간 사진을 확인하고 합의된 범위에서 수정해요.</small></span>
                    </label>
                    <label>
                      <input type="radio" name="method" />
                      <span><b>작가의 스타일에 맡기기</b><small>기본 분위기만 정하고 세부 표현은 작가에게 맡겨요.</small></span>
                    </label>
                  </div>
                  <label className="check-line"><input type="checkbox" required /> 리페인트는 원상 복구가 어렵다는 점을 확인했습니다.</label>
                </div>
              )}
              <div className="form-actions">
                {step > 1 && <button type="button" className="secondary-button" onClick={() => setStep((current) => current - 1)}>이전</button>}
                <button className="primary-button" type="submit">{step === 3 ? "요청서 등록하기" : "다음 단계"}</button>
              </div>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function Home({
  onBrowse,
  onRequest,
  onArtist,
}: {
  onBrowse: () => void;
  onRequest: () => void;
  onArtist: (artist: Artist) => void;
}) {
  return (
    <main>
      <section className="hero">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FIGURE REPAINT MARKETPLACE</p>
            <h1>소중한 피규어,<br /><em>새로운 표정</em>을 만나다.</h1>
            <p className="hero-description">
              검증된 리페인터의 전후 작업을 비교하고,<br />
              내 피규어에 꼭 맞는 작업자를 만나보세요.
            </p>
            <div className="hero-buttons">
              <button className="primary-button" onClick={onBrowse}>작업자 둘러보기 <span>→</span></button>
              <button className="text-button" onClick={onRequest}>원하는 작업자를 못 찾겠어요 <span>↗</span></button>
            </div>
            <div className="trust-row">
              <span>✓ 검증된 포트폴리오</span>
              <span>✓ 작업 범위 사전 확정</span>
              <span>✓ 단계별 진행 확인</span>
            </div>
          </div>
          <div className="hero-visual">
            <BeforeAfter />
            <div className="floating-card float-top">
              <span className="mini-avatar">L</span>
              <div><b>라일락 스튜디오</b><small>얼굴 리페인트 전문</small></div>
              <span className="verified">✓</span>
            </div>
            <div className="floating-card float-bottom">
              <span className="status-dot" />
              <div><small>현재 진행</small><b>리페인트 작업 중</b></div>
              <strong>60%</strong>
            </div>
          </div>
        </div>
        <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
      </section>

      <section className="section artists-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">AVAILABLE NOW</p>
            <h2>지금 의뢰 가능한 리페인터</h2>
            <p>포트폴리오와 작업 조건을 꼼꼼히 확인해 보세요.</p>
          </div>
          <button className="see-all" onClick={onBrowse}>전체 작업자 보기 <span>→</span></button>
        </div>
        <div className="artist-grid">
          {artists.map((artist) => <ArtistCard key={artist.id} artist={artist} onSelect={onArtist} />)}
        </div>
      </section>

      <section className="section styles-section">
        <div className="section-heading compact-heading">
          <div>
            <p className="eyebrow">FIND YOUR STYLE</p>
            <h2>어떤 분위기를 원하세요?</h2>
          </div>
        </div>
        <div className="style-grid">
          {styles.map((style) => (
            <button className={`style-card ${style.className}`} key={style.label} onClick={onBrowse}>
              <span className="style-mark">{style.mark}</span>
              <strong>{style.label}</strong>
              <span>작업자 보기 →</span>
            </button>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="section process-inner">
          <div className="process-heading">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>맡기는 순간부터<br />돌아오는 날까지</h2>
            <p>합의한 작업 내용과 진행 단계를<br />한눈에 확인할 수 있어요.</p>
          </div>
          <ol className="process-list">
            {[
              ["01", "작업자 선택", "전후 포트폴리오와 조건을 비교해요."],
              ["02", "작업 내용 확정", "가격, 범위, 기간을 시작 전에 정해요."],
              ["03", "진행 과정 확인", "수령부터 리페인트까지 단계를 확인해요."],
              ["04", "완성 및 반환", "완성 사진을 확인하고 안전하게 돌려받아요."],
            ].map(([number, title, body]) => (
              <li key={number}>
                <span>{number}</span>
                <div><b>{title}</b><small>{body}</small></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section request-banner">
        <div>
          <p className="eyebrow">NEED A LITTLE HELP?</p>
          <h2>어떤 작업자가 맞을지 모르겠다면</h2>
          <p>피규어 사진과 원하는 모습을 알려주세요.<br />요청에 맞는 리페인터를 함께 찾아드릴게요.</p>
          <button className="light-button" onClick={onRequest}>리페인트 요청서 작성하기 <span>→</span></button>
        </div>
        <div className="banner-card">
          <span className="paint-stroke">R</span>
          <p>당신의 피규어가<br /><b>다시 사랑받는 순간</b></p>
        </div>
      </section>
    </main>
  );
}

function Browse({
  onArtist,
  onRequest,
}: {
  onArtist: (artist: Artist) => void;
  onRequest: () => void;
}) {
  const [filter, setFilter] = useState("전체");
  const [search, setSearch] = useState("");
  const filters = ["전체", "얼굴 리페인트", "부분 리페인트", "전체 리페인트", "넨도로이드", "스케일 피규어"];
  const results = useMemo(() => artists.filter((artist) => {
    const matchesFilter = filter === "전체" || [...artist.tags, ...artist.figureTypes].includes(filter);
    const matchesSearch = `${artist.name} ${artist.specialty} ${artist.tags.join(" ")}`.includes(search);
    return matchesFilter && matchesSearch;
  }), [filter, search]);

  return (
    <main className="browse-page">
      <section className="browse-hero section">
        <p className="eyebrow">MEET THE REPAINTERS</p>
        <h1>내 피규어에 맞는<br />리페인터를 찾아보세요.</h1>
        <p>실제 전후 작업과 조건을 비교하고 안심하고 의뢰하세요.</p>
        <label className="search-box">
          <span>⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="작업자명이나 원하는 스타일을 검색해 보세요" />
        </label>
      </section>
      <section className="section browse-results">
        <div className="filter-row">
          {filters.map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}
        </div>
        <div className="results-heading"><b>{results.length}명의 리페인터</b><span>현재 접수 가능 순</span></div>
        {results.length ? (
          <div className="artist-grid">{results.map((artist) => <ArtistCard key={artist.id} artist={artist} onSelect={onArtist} />)}</div>
        ) : (
          <div className="empty-state">
            <span>R</span>
            <h2>조건에 맞는 작업자를 찾지 못했어요</h2>
            <p>요청서를 남기면 조건에 맞는 작업자를 함께 찾아드릴게요.</p>
            <button className="primary-button" onClick={onRequest}>리페인트 요청하기</button>
          </div>
        )}
      </section>
    </main>
  );
}

function ArtistDetail({ artist, onRequest }: { artist: Artist; onRequest: () => void }) {
  return (
    <main className="detail-page">
      <section className="section detail-hero">
        <div className="detail-gallery">
          <BeforeAfter crop={artist.crop} />
          <div className="thumbnail-row">
            <div className="detail-thumb selected" />
            <div className="detail-thumb second" />
            <div className="detail-thumb third" />
          </div>
        </div>
        <div className="detail-info">
          <div className="availability"><span className="status-dot" /> 지금 의뢰 가능 · {artist.slots}자리 남음</div>
          <p className="eyebrow">VERIFIED REPAINTER</p>
          <h1>{artist.name}</h1>
          <p className="handle">@{artist.handle}</p>
          <h2>{artist.specialty}</h2>
          <p className="detail-description">{artist.description}</p>
          <div className="tag-row">{artist.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <dl className="detail-stats">
            <div><dt>평균 작업 금액</dt><dd>{artist.price}</dd></div>
            <div><dt>평균 작업 기간</dt><dd>{artist.duration}</dd></div>
            <div><dt>후기</dt><dd>★ {artist.rating} <small>({artist.reviews})</small></dd></div>
          </dl>
          <button className="primary-button full-button" onClick={onRequest}>이 작업자에게 의뢰하기 <span>→</span></button>
          <p className="safe-note">✓ 견적 수락 전에는 결제되지 않아요</p>
        </div>
      </section>
      <section className="section detail-content">
        <div className="portfolio-column">
          <p className="eyebrow">PORTFOLIO 01</p>
          <h2>눈매와 눈동자 색 변경,<br />은은한 볼터치 추가</h2>
          <BeforeAfter crop={artist.crop} />
        </div>
        <aside className="work-brief">
          <h3>이 작업의 의뢰 내용</h3>
          <div><small>작업 대상</small><b>넨도로이드 얼굴 파츠 2개</b></div>
          <div><small>변경한 부분</small><b>눈매 · 눈동자 색 · 볼터치</b></div>
          <div><small>작업 기간</small><b>18일</b></div>
          <div><small>가격대</small><b>8만–10만 원대</b></div>
          <blockquote>“원래 캐릭터의 차분한 인상은 유지하면서 눈빛에 깊이를 더했어요.”</blockquote>
        </aside>
      </section>
    </main>
  );
}

function Footer({ onHome, onBrowse, onRequest }: { onHome: () => void; onBrowse: () => void; onRequest: () => void }) {
  return (
    <footer>
      <div className="footer-inner">
        <Logo onClick={onHome} />
        <p>피규어 리페인트, 누구에게 맡겨야 할지 고민될 때.</p>
        <div>
          <button onClick={onBrowse}>작업자 둘러보기</button>
          <button onClick={onRequest}>리페인트 요청하기</button>
          <button>이용 정책</button>
        </div>
        <small>© 2026 RE:PAINT. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState<"home" | "browse" | "detail">("home");
  const [selectedArtist, setSelectedArtist] = useState(artists[0]);
  const [requestOpen, setRequestOpen] = useState(false);

  const navigate = (nextView: "home" | "browse") => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openArtist = (artist: Artist) => {
    setSelectedArtist(artist);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header
        onHome={() => navigate("home")}
        onBrowse={() => navigate("browse")}
        onRequest={() => setRequestOpen(true)}
        active={view}
      />
      {view === "home" && <Home onBrowse={() => navigate("browse")} onRequest={() => setRequestOpen(true)} onArtist={openArtist} />}
      {view === "browse" && <Browse onArtist={openArtist} onRequest={() => setRequestOpen(true)} />}
      {view === "detail" && <ArtistDetail artist={selectedArtist} onRequest={() => setRequestOpen(true)} />}
      <Footer onHome={() => navigate("home")} onBrowse={() => navigate("browse")} onRequest={() => setRequestOpen(true)} />
      {requestOpen && <RequestModal onClose={() => setRequestOpen(false)} />}
    </>
  );
}
