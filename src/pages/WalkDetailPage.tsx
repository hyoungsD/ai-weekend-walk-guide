import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';
import { WalkDetailContent } from '../components/walk/WalkDetailContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useWalk } from '../hooks/useWalks';

export function WalkDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const { walk, status } = useWalk(id);
  const loading = status === 'loading';
  // 데이터가 준비된 뒤에도 id가 없을 때만 "찾을 수 없음"으로 본다.
  const notFound = !loading && !walk;
  const currentLabel = walk ? walk.title : loading ? '불러오는 중' : '찾을 수 없는 모임';
  useDocumentTitle(walk ? walk.title : loading ? '불러오는 중' : '모임을 찾을 수 없어요');

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="이동 경로">
        <ol>
          <li>
            <Link to="/walks">모임 목록</Link>
          </li>
          <li aria-current="page">{currentLabel}</li>
        </ol>
      </nav>
      {loading && <LoadingState message="모임 정보를 불러오는 중이에요." />}
      {walk && (
        // key로 다른 모임으로 이동할 때 날씨 상태를 새로 시작한다.
        // 데이터가 준비된 뒤에만 그리므로 useWeather는 항상 실제 모임으로 호출된다.
        <WalkDetailContent key={walk.id} walk={walk} />
      )}
      {notFound && (
        <EmptyState
          headingLevel="h1"
          title="요청하신 모임을 찾을 수 없어요."
          description="주소가 바뀌었거나 삭제된 모임일 수 있어요."
          action={
            <Link className="btn btn--primary" to="/walks">
              모임 목록으로 돌아가기
            </Link>
          }
        />
      )}
    </div>
  );
}
