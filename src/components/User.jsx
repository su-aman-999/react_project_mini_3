import React, { useEffect, useState } from "react";

import { useParams } from "react-router";

function User() {
  const { id } = useParams();

  const url = `https://dummyjson.com/users/${id}`;
  const [userData, setUserData] = useState(null);

  async function fetUserData() {
    const response = await fetch(url);
    console.log(id);

    const data = await response.json();
    setUserData(data);
    console.log(data);
  }

  useEffect(() => {
    fetUserData();
  }, []);

  return userData ? (
    <div>
      <div>
        <img
          className="m-auto"
          src={userData.image}
          alt={userData.firstName + " " + userData.lastName}
        />
      </div>

      <div>
        <h2>ID: {userData.id}</h2>
        <h2>Name: {userData.firstName + " " + userData.lastName}</h2>
        <h3>Age: {userData.age}</h3>
        <h3>Gender: {userData.gender}</h3>
        <h3>Email: {userData.email}</h3>
        <h3>University: {userData.university}</h3>
        <h3>Phone: {userData.phone}</h3>
        <h3>Username: {userData.username}</h3>
        <h3>Password: {userData.password}</h3>
        <h3>
          Company:{" "}
          {`${userData.company.name}, ${userData.company.title}, ${userData.company.department} ,${userData.company.address.address}`}
        </h3>
        <h3>Height: {userData.height}</h3>
        <h3>Weight: {userData.weight}</h3>
      </div>
    </div>
  ) : (
    <h2> Loading...</h2>
  );
}

export default User;
