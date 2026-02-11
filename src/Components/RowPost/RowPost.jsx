import "./RowPost.css";
import { useEffect, useState } from "react";
import YouTube from "react-youtube";
import { imageUrl, API_KEY } from "../../Constants/constant";
import axios from "../../axios";

function RowPost(props) {
  const [movie, setMovie] = useState([]);
  const [urlId, setUrlId] = useState("");

  useEffect(() => {
    axios.get(props.url).then((response) => {
      console.log(response.data);
      setMovie(response.data.results);
    });
  }, [props.url]);

  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  const handleMovie = (id) => {
    console.log(id);
    axios
      .get(`/movie/${id}/videos?api_key=${API_KEY}&language=en-US`)
      .then((response) => {
        console.log(response.data);
        setUrlId(response.data.results[0].key);
      });
  };

  return (
    <div className="row">
      <h2>{props.title}</h2>

      <div className="posters">
        {movie.map((each) => (
          <div key={each.id}>
            <img 
              onClick={() => handleMovie(each.id)}
              className={props.isSmall ? "smallposter" : "poster"}
              src={`${imageUrl}${each.backdrop_path}`}
              alt={each.name || "poster"}
            />
            <p className="poster_title" >{each.title || each.name}</p>
          </div>
        ))}
      </div>

      {urlId && <YouTube opts={opts} videoId={urlId} />}
    </div>
  );
}

export default RowPost;
