import { NavLink, Outlet } from "react-router";

function Details() {
  return (
    <div>
      <h1>Welocme to Details Page</h1>
      <nav>
        <NavLink to="name" className="px-4">
          Name
        </NavLink>
        <NavLink to="age" className="px-4">
          Age
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export default Details;

export function Zero() {
  return <h2>Nothing</h2>;
}

export function Name() {
  return <h2>Name: Aman Kumar</h2>;
}

export function Age() {
  return <h2>Age: Aman Kumar</h2>;
}
