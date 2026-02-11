import React, { useState, useEffect } from "react";
import "./Banner.css";
import { API_KEY, imageUrl } from "../../Constants/constant";
import axios from "../../axios";

function Banner() {
  const [data, setData] = useState(null);
  useEffect(() => {
    axios
      .get(`/discover/tv?api_key=${API_KEY}&with_networks=213`)
      .then((Response) => {
        const results = Response.data.results;

        const randomIndex = Math.floor(Math.random() * results.length);

        setData(results[randomIndex]);
      });
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${data ? imageUrl + data.backdrop_path : ""})`,
      }}
    >
      <div className="content">
        <h1 className="title">{data ? data.name : ""}</h1>

        <div className="banner_button">
          <button className="button">Play</button>
          <button className="button">My List</button>
        </div>

        <h1 className="description">{truncate(data?.overview, 150)}</h1>
      </div>

      <div className="fade_bottom"></div>
    </div>
  );
}

export default Banner;
