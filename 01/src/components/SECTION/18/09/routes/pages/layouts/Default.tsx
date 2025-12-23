import { NavLink, Outlet } from "react-router-dom";

const Default = () => {
  return (
    <>
      <header>
        <h1>Header</h1>
        <ul>
          <li>
            <NavLink to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive, isPending, isTransitioning }) => [
                isActive ? 'isActive' : 'none',
                isPending ? 'isPending' : '',
                isTransitioning ? 'isTransition' : ''
              ].join(" ")}
              viewTransition
            >
              {({ isActive, isPending, isTransitioning }) => [
                isActive ? 'isActive' : 'none',
                isPending ? 'isPending' : '',
                isTransitioning ? 'isTransition' : ''
              ].join(" ")}
            </NavLink>
          </li>
          <li>
            <NavLink to="/login">
              Login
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