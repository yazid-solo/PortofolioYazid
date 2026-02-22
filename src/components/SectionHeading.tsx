type Props = {
  kicker: string;
  title: string;
  desc: string;
};

export default function SectionHeading({ kicker, title, desc }: Props) {
  return (
    <div className="section__head reveal">
      <div className="section__kicker">
        <span className="line" aria-hidden="true"></span>
        {kicker}
      </div>
      <h2 className="section__title">{title}</h2>
      <p className="section__desc">{desc}</p>
    </div>
  );
}
