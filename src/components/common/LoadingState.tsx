interface LoadingStateProps {
  /** 화면과 화면 낭독기에 함께 보여 줄 안내 문구 */
  message: string;
}

/** 데이터를 불러오는 동안 보여 주는 안내. 빈 상태(.empty)와 같은 상자 모양을 쓴다. */
export function LoadingState({ message }: LoadingStateProps) {
  return (
    <div className="empty" role="status" aria-live="polite">
      <p>{message}</p>
    </div>
  );
}
