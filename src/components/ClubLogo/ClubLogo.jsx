import "./ClubLogo.css";

// size : "small", "medium" (par défaut) ou "large"
export default function ClubLogo(props) {
  const isImage = props.club.logo.startsWith("/");

  return (
    <div className={"club-logo " + (props.size || "medium")}>
      {isImage ? (
        <img src={props.club.logo} alt={props.club.name} />
      ) : (
        <span>{props.club.logo}</span>
      )}
    </div>
  );
}
