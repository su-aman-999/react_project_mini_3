import React from "react";
import { Link } from "react-router";

function Profile({ user }) {
  return (
    <>
      <Link
        to={`/User/${user.id}`}
        className="flex  gap-4 max-w-[22rem] border px-4 py-4 rounded-2xl cursor-pointer hover:bg-gray-900 transition-all duration-300 ease-in"
      >
        <div>
          <img src={user.image} alt={user.firstName + " " + user.lastName} />
        </div>

        <div className="text-left">
          <h2>
            {`${user.id}.`} Name: {user.firstName + " " + user.lastName}{" "}
          </h2>
          <h3>DOB: {user.birthDate}</h3>
          <h3>Age: {user.age}</h3>
          <h3>Phone: {user.phone}</h3>
        </div>
      </Link>
      <h1>{console.log(user)}</h1>
    </>
  );
}

export default Profile;
