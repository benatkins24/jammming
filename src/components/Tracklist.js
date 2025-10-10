import React, { useState } from "react";
import "../styles/Tracklist.css";
import "../styles/App.css";
import Track from "./Track.js";

import Playlist from "./Playlist.js";
import "../styles/Tracklist.module.css";

function Tracklist(props) {
   return (
    <div className="trackListContainer ">
      {props.userSearchResults.map((track) => (
        <Track
          track={track}
          key={track.id}
          isRemoval={props.isRemoval}
          onAdd={props.onAdd}
          onRemove={props.onRemove}
        />
      ))}
    </div>
      );   
}

export default Tracklist;
