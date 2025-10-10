import React, { use } from "react";
import { useState } from "react";
import "../styles/Playlist.css";
import Tracklist from "./Tracklist.js";
import "../styles/Playlist.module.css";

function Playlist(props) {
  function handleNameChange({ target }) {
    props.onNameChange(target.value);
  }

  function handleSave() {
    props.onSave();
  }

  return (
    <div className="tracklistContainer">
      <input defaultValue={"New Playlist"} onChange={handleNameChange} />
      <Tracklist
        userSearchResults={props.playlistTracks}
        isRemoval={true}
        onRemove={props.onRemove}
      />
      <button className="Playlist-save" onClick={handleSave}>
        SAVE TO SPOTIFY
      </button>
    </div>
  );
}

export default Playlist;
