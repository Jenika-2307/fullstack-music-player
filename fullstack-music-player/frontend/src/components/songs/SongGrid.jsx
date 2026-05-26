import React from "react";
import "../../css/songs/SongGrid.css";
import SongCard from "./SongCard";

const SongGrid = ({ songs ,onSelectFavourite}) => {
if(!songs||songs.length===0){
  return(
    <div className="song-geid-empty">
      <p className="empty-text">
        No Favourite song yet
      </p>
      <p className="empty-subtext">
        Start exploaring and add songs to your favourites!
      </p>
    </div>
  );
}

  return (
    <div className="song-grid-wrapper">
      <h2 className="song-grid-heading">Your Favourites</h2>
      <div className="song-grid">
      {songs.map((song) => (
        <SongCard key={song.id}song={song}onSelectFavourite={()=>onSelectFavourite(song)}/>
      ))}
    </div>
    </div>
    
  );
};

export default SongGrid;
