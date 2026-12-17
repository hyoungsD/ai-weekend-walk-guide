import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';
import { WalkCard } from '../components/walk/WalkCard';
import { WalkTabs } from '../components/walk/WalkTabs';
import { panelId, tabId, type WalkTabKey } from '../components/walk/walkTabIds';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useWalks } from '../hooks/useWalks';
import { getSeoulToday } from '../utils/date';
import { splitWalksByTab } from '../utils/walkLists';

const EMPTY_TEXT: Record<WalkTabKey, { title: string; description: string }> = {
  upcoming: {
    title: '아직 예정된 모임이 없어요.',
    description: '새 모임이 정해지면 이곳에 가장 먼저 올라와요.',
  },
  past: {
    title: '아직 지난 모임이 없어요.',
    description: '첫 모임이 끝나면 이곳에 기록이 남아요.',
  },
};

export function WalkListPage() {
  useDocumentTitle('모임 목록');
  // 선택한 탭은 주소(?tab=past)에 남겨 새로고침·뒤로 가기에도 유지한다.
  const [searchParams, setSearchParams] = useSearchParams();
  const selected: WalkTabKey = searchParams.get('tab') === 'past' ? 'past' : 'upcoming';
  const { walks, status } = useWalks();
  const lists = splitWalksByTab(walks, getSeoulToday());

  const handleSelect = (key: WalkTabKey): void => {
    setSearchParams(key === 'past' ? { tab: 'past' } : {}, { replace: true });
  };

  const tabs = [
    { key: 'upcoming' as const, label: '예정', count: lists.upcoming.length },
    { key: 'past' as const, label: '지난 모임', count: lists.past.length },
  ];

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>모임 목록</h1>
          <p>예정된 모임은 가까운 날짜순, 지난 모임은 최근 날짜순으로 보여요.</p>
        </div>
      </div>
      <div className="container" aria-busy={status === 'loading'}>
        {status === 'loading' ? (
          // 개수가 정해지기 전에는 탭을 그리지 않는다 (0건으로 잘못 보이지 않도록).
          <LoadingState message="모임 목록을 불러오는 중이에요." />
        ) : (
          <>
            <WalkTabs tabs={tabs} selected={selected} onSelect={handleSelect} />
            {tabs.map(({ key }) => {
              const items = lists[key];
              return (
                <section
                  key={key}
                  id={panelId(key)}
                  role="tabpanel"
                  aria-labelledby={tabId(key)}
                  tabIndex={0}
                  hidden={key !== selected}
                >
                  {items.length === 0 ? (
                    <EmptyState title={EMPTY_TEXT[key].title} description={EMPTY_TEXT[key].description} />
                  ) : (
                    <div className="grid">
                      {items.map((walk) => (
                        <WalkCard key={walk.id} walk={walk} />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}
      </div>
    </>
  );
}
