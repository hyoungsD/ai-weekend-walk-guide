import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="logo" to="/">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle className="sc-sun" cx="20" cy="12" r="6" />
            <path className="sc-near" d="M2 26c8-6 16-7 28-5v7H2z" />
            <path className="sc-path" d="M12 28c3-3 7-5 12-6l1 1c-4 1-7 3-9 5z" />
          </svg>
          <span>주말 동네 산책</span>
        </Link>
        <nav className="nav" aria-label="주요 메뉴">
          <ul>
            <li>
              {/* NavLink가 현재 페이지에 aria-current="page"를 붙여 준다. */}
              <NavLink to="/" end>홈</NavLink>
            </li>
            <li>
              <NavLink to="/walks">모임 목록</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
