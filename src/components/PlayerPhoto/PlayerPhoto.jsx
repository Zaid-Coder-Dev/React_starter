import "./PlayerPhoto.css";

// size : "card" (grande image des cartes), "small" ou "large"
export default function PlayerPhoto(props) {
  const isImage = props.player.photo.startsWith("/");

  return (
    <div className={"player-photo " + (props.size || "card")}>
      {isImage ? (
        <img src={props.player.photo} alt={props.player.name} />
      ) : (
        <span>{props.player.photo}</span>
      )}
    </div>
  );
}
