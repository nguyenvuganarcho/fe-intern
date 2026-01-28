import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function login() {
  const params = useParams();
  const [loginNoti, setloginNoti] = useState("");
  const [userName, setuserName] = useState("");
  const [password, setpassword] = useState("");

 const [user, setuser] = useState({});

  useEffect(() => {
    console.log(params.id);
  }, [params.id]);

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("LOGIN CLICKED");

    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "emilys",
        password: "emilyspass",
        expiresInMins: 30, // optional, defaults to 60
      }), // Include cookies (e.g., accessToken) in the request
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setuser(data);
        setloginNoti("Login Successful");
      })
  };

  return (
    <>
      <div>
        <form onSubmit={handleLogin}>
          <div>
            <label>Username:</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setuserName(e.target.value)}
            />
          </div>
          <div>
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />
          </div>
          <div>
            <button type="submit">Login</button>
          </div>
        </form>
        {loginNoti !== "" ? <p>{loginNoti}</p> : null}
        {user.firstName !== "" ? <p>{user.firstName}</p>: null}
        {user.image !== "" ? <img src={user.image} alt="User Image" /> : null}
      </div>
    </>
  );
}
