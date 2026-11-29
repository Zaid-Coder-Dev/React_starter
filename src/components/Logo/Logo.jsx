import "./Logo.css";

export default function Logo({ value, fallback }) {
  if (value && value.startsWith("http")) {
    return <img className="logo-img" src={value} alt="" />;
  }
  return <span className="logo-emoji">{value || fallback}</span>;
}
