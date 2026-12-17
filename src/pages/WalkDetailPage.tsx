import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { WalkDetailContent } from '../components/walk/WalkDetailContent';
import { findWalkById } from '../data/walks';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function WalkDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const walk = findWalkById(id);
  useDocumentTitle(walk ? walk.title : '모임을 찾을 수 없어요');

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="이동 경로">
        <ol>
          <li>
            <Link to="/walks">모임 목록</Link>
          </li>
          <li aria-current="page">{walk ? walk.title : '찾을 수 없는 모임'}</li>
        </ol>
      </nav>
      {walk ? (
        // key로 다른 모임으로 이동할 때 날씨 상태를 새로 시작한다.
        <WalkDetailContent key={walk.id} walk={walk} />
      ) : (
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
