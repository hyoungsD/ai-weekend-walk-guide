export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <strong>주말 동네 산책</strong>은 동네 주민이 자율로 운영하는 무료 산책 모임이에요. 참가
          신청 없이 시간에 맞춰 집결지로 오시면 돼요.
        </p>
        <p>
          날씨 데이터:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
            Open-Meteo.com<span className="visually-hidden"> (새 탭에서 열림)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
