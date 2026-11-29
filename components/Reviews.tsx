import ReviewGrid from "./ReviewGrid";

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews">
      <div className="section-label reveal">06 — Client Love</div>
      <div className="section-heading reveal">
        <p className="kicker">What clients say</p>
        <h2>
          Straight from people <span>who’ve worked with me.</span>
        </h2>
      </div>
      <ReviewGrid />
    </section>
  );
}
