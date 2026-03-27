import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Profile from "./Profile";

const url = `https://dummyjson.com/users`;

function Github() {
  const [usersData, setUsersData] = useState(null);

  async function fetchUsers() {
    console.log(url);
    const response = await fetch(url);
    const data = await response.json();
    const users = data.users;
    setUsersData(users);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return usersData ? (
    <>
      <div className="flex flex-row flex-wrap justify-center gap-8 align-middle mt-8">
        {usersData.map((user) => {
          return <Profile user={user} />;
        })}
      </div>
    </>
  ) : (
    <>
      <h1>User Profile:</h1>
      <h2>Loading...</h2>
    </>
  );
}

export default Github;
