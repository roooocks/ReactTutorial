import { NavLink, Outlet } from "react-router-dom";

/***
 * <li>
      // 실제 렌더링 시 a태그가 들어간다.
      // to에 값을 넣어서 페이지 이동을 할 수 있다.
      <Link to="/">Home</Link>
    </li>
    <li>
      <Link to="/about">About</Link>
    </li>
 */

const Default = () => {
  return (
    <>
      <header>
        <h1>Header</h1>
        <ul>
          <li>
            {/* 현재 위치와 to의 경로가 맞다면 active 클래스가 붙는다. */}
            <NavLink to="/">
              Home
            </NavLink>
          </li>
          <li>
            {/* 또한 isActive(현재 경로와 같은지), isPending(현재 경로가 로딩 중인지), isTransition(페이지 전환 시 transition 적용이 되어있는지 ) 속성 값 사용이 가능해, 커스텀이 용이해진다. */}
            <NavLink
              to="/about"
              className={({ isActive, isPending, isTransitioning }) => [
                isActive ? 'isActive' : 'none',
                isPending ? 'isPending' : '',
                isTransitioning ? 'isTransition' : ''
              ].join(" ")}
              viewTransition // 엄청 부드럽게 화면이 전환된다.
            >
              {/* NavLink의 children 영역에서 위의 is어쩌고 상태 사용이 가능하다. */}
              {/* 단, children 영역에는 아무것도 있어선 안된다. */}
              {({ isActive, isPending, isTransitioning }) => [
                isActive ? 'isActive' : '',
                isPending ? 'isPending' : '',
                isTransitioning ? 'isTransition' : ''
              ].join(" ")}
            </NavLink>
          </li>
        </ul>
      </header>
      <Outlet />
      <footer>
        <h1>Footer</h1>
      </footer>
    </>
  );
};

export default Default;