type MarqueeBandProps = {
  items: string[];
  tone?: "accent" | "subtle";
  reverse?: boolean;
};

export function MarqueeBand({
  items,
  tone = "accent",
  reverse = false,
}: MarqueeBandProps) {
  return (
    <div
      className={`lp-marquee lp-marquee--${tone}`}
      aria-label={`Destaques: ${items.join(", ")}`}
    >
      <div
        className={`lp-marquee__track ${
          reverse ? "lp-marquee__track--reverse" : ""
        }`}
      >
        <ul className="lp-marquee__group">
          {items.map((item) => (
            <li key={item} className="lp-marquee__item">
              <span>{item}</span>
              <span aria-hidden="true" className="lp-marquee__dot">
                ◆
              </span>
            </li>
          ))}
        </ul>
        <ul className="lp-marquee__group" aria-hidden="true">
          {items.map((item) => (
            <li key={`${item}-clone`} className="lp-marquee__item">
              <span>{item}</span>
              <span className="lp-marquee__dot">◆</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
