import satisfactionBadge from "../assets/review/satisfaction-badge.png";

export default function GuaranteeSeal({ size = 72 }) {
  return (
    <img
      className="seal"
      src={satisfactionBadge}
      alt="100% satisfaction guarantee"
      width={size}
      height={size}
    />
  );
}
