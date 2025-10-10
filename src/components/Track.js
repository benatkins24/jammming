import React from "react";
//import "../styles/Track.css";
import "../styles/Track.module.css";

const Track = (props) => {
    function renderAction() {
    if (!props.isRemoval) {
      return (
        <button className="Track-action" onClick={passTrack}>
          +
        </button>
      );
    }
    return (
      <button className="Track-action" onClick={passTracktoRemove}>
        -
      </button>
    );
  }
  function passTrack() {
    props.onAdd(props.track);
  }
  function passTracktoRemove() {
    props.onRemove(props.track);
  }
  return (
    <div className="Track-information">
      <h2>Song: {props.track.name}</h2>
      <p>Artist: {props.track.artist}</p> | <p>Album: {props.track.album}</p>
      {renderAction()}
    </div>
  );
};

export default Track;
