// Place the PDFs in public/activities/ using the file names below.
import { Link } from "react-router-dom";

const activities = [
  { file: "air-pollution-filter", title: "Air Pollution Filter", field: "Environmental engineering", connection: "The güiro and the gourds it is made from" },
  { file: "roof-that-rocks", title: "Build a Roof That Rocks!", field: "Structural engineering", connection: "The Hollywood Palladium" },
  { file: "power-the-radio-stations", title: "Power the Radio Stations", field: "Electrical engineering", connection: "Thee Midniters and East Los Angeles radio" },
  { file: "record-quality-check", title: "Record Quality Check", field: "Manufacturing and quality control", connection: "Johnny Pacheco and Fania Records" },
  { file: "lowrider-balloon-car", title: "Lowrider: Balloon-Powered Car", field: "Mechanical engineering", connection: "Mexican American lowriding culture" },
  { file: "interactive-digital-exhibit", title: "Build an Interactive Digital Exhibit", field: "Web development", connection: "Latino stories of your choosing" },
  { file: "fuel-carrier-plane", title: "Fuel Carrier Plane", field: "Aerospace engineering", connection: "Pilot Olga Custodio" },
  { file: "baseball-helmet", title: "Design a Baseball Helmet", field: "Biomedical engineering", connection: "Roberto Clemente" },
  { file: "pinata-glue", title: "Piñata Glue: Molecular Bonds", field: "Chemical engineering", connection: "Piñatas and Las Posadas" },
];

export default function Activities() {
  return (
    <div className="page container">
      <p>
        <Link className="text-link" to="/work">
          <span aria-hidden="true">←</span> Back to Work
        </Link>
      </p>
      <h1 className="page-title">STEM Activities</h1>
      <p className="section-sub">
        Free, hands-on engineering design challenges rooted in Latino history and culture.
        Each PDF includes the challenge, judging rubric, grade-level adjustments, and facilitator notes.
      </p>

      <div className="project-grid">
        {activities.map((a) => (
          <article key={a.file} className="project-card">
            <p className="kicker">{a.field}</p>
            <h2 className="h3">{a.title}</h2>
            <p className="meta">{a.connection}</p>
            <a
              className="text-link"
              href={`${import.meta.env.BASE_URL}activities/${a.file}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> for {a.title} (opens in a new tab)</span>
            </a>
          </article>
        ))}
      </div>

      <p className="meta" style={{ marginTop: "2rem" }}>
        An independent project by Living Archive Labs. Not affiliated with or endorsed by any museum
        or organization mentioned.
      </p>
    </div>
  );
}
