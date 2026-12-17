import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { HeroScene } from '../components/common/HeroScene';
import { Icon, type IconName } from '../components/common/Icon';
import { LoadingState } from '../components/common/LoadingState';
import { WalkHighlight } from '../components/walk/WalkHighlight';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useWalks } from '../hooks/useWalks';
import type { Walk } from '../types/walk';
import { getSeoulToday, isThisWeekend } from '../utils/date';
import { getHighlightWalks } from '../utils/walkLists';

interface HowtoItem {
  icon: IconName;
  title: string;
  text: string;
}

const HOWTO: HowtoItem[] = [
  { icon: 'people', title: '누구나 참여', text: '나이, 걸음 속도 상관없이 함께 걸어요.' },
  { icon: 'pin', title: '신청 없이 집결지로', text: '시간에 맞춰 집결지에 오면 바로 출발해요.' },
  { icon: 'free', title: '참가비 무료', text: '준비물만 챙겨 가벼운 마음으로 오세요.' },
];

/** 하이라이트 섹션 제목. 히어로 버튼은 "{제목} 보기"로 쓴다 (기획서 6장 5번). */
type HighlightHeading = '이번 주말 모임' | '다가오는 모임';

/** 가장 가까운 모임이 이번 주(월~일) 토·일이면 "이번 주말 모임", 아니면 "다가오는 모임". 모임이 없으면 기본 제목. */
function getHighlightHeading(walk: Walk | undefined, today: string): HighlightHeading {
  if (!walk || isThisWeekend(walk.date, today)) return '이번 주말 모임';
  return '다가오는 모임';
}

export function HomePage() {
  useDocumentTitle('홈');
  const { walks, status } = useWalks();
  const loading = status === 'loading';
  const today = getSeoulToday();
  const highlights = getHighlightWalks(walks, today);
  const firstWalk = highlights[0];
  const heading = getHighlightHeading(firstWalk, today);

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <HeroScene />
        <div className="container">
          <div className="hero__text">
            <h1 className="hero__title" id="home-title">주말 아침, 동네를 천천히 함께 걸어요</h1>
            <p className="hero__lead">
              가까운 물길과 공원을 한 시간 남짓 함께 걷는 동네 모임이에요. 일정과 집결지, 산책 날
              날씨를 한곳에서 확인하세요.
            </p>
            {firstWalk && (
              <div className="hero__actions">
                <Link className="btn btn--primary" to={`/walks/${firstWalk.id}`}>
                  {heading} 보기
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="howto" aria-label="참여 방식">
        <div className="container">
          <ul>
            {HOWTO.map((item) => (
              <li key={item.title}>
                <Icon name={item.icon} />
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--join" aria-labelledby="home-walks" aria-busy={loading}>
        <div className="container">
          <div className="section__head">
            <h2 className="section__title" id="home-walks">{heading}</h2>
            <p className="section__sub">가장 가까운 예정 모임이에요</p>
          </div>
          {loading && <LoadingState message="모임 정보를 불러오는 중이에요." />}
          {!loading && highlights.length === 0 && (
            <EmptyState
              title="현재 예정된 모임이 없어요."
              description="지난 모임을 둘러보세요."
              action={
                <Link className="btn btn--ghost" to="/walks?tab=past">
                  지난 모임 보기
                </Link>
              }
            />
          )}
          {highlights.length === 1 && <WalkHighlight walk={highlights[0]} today={today} />}
          {highlights.length > 1 && (
            <div className="highlights highlights--pair">
              {highlights.map((walk) => (
                <WalkHighlight key={walk.id} walk={walk} today={today} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--after" aria-label="바로가기">
        <div className="container">
          <div className="shortcut">
            <p>예정된 모임과 지난 모임을 날짜순으로 모아 두었어요.</p>
            <Link className="btn btn--primary" to="/walks">
              전체 모임 보기 <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
