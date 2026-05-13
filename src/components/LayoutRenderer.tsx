import type { LayoutComponent } from "../types";

type Props = {
  component: LayoutComponent;
};

export function LayoutRenderer({ component }: Props) {
  switch (component.type) {
    case "Section":
      return (
        <section className={`section section-${component.data.direction ?? "col"}`}>
          {component.components?.map((child) => (
            <LayoutRenderer key={child.id} component={child} />
          ))}
        </section>
      );

    case "Heading": {
      const level = component.data.level ?? "h2";
      const text = component.data.text ?? "";

      if (level === "h1") return <h1>{text}</h1>;
      if (level === "h2") return <h2>{text}</h2>;
      if (level === "h3") return <h3>{text}</h3>;

      return <h2>{text}</h2>;
    }

    case "Paragraph":
      return <p className="paragraph">{component.data.text}</p>;

    case "SpeakerList":
      return (
        <section className="card-list">
          <h2>{component.data.title}</h2>
          <div className="grid">
            {component.components?.map((child) => (
              <LayoutRenderer key={child.id} component={child} />
            ))}
          </div>
        </section>
      );

    case "SpeakerCard":
      return (
        <article className="card">
          {component.data.image && <img src={component.data.image} alt={component.data.name} />}
          <h3>{component.data.name}</h3>
          <p>{component.data.title}</p>
        </article>
      );

    case "SessionSchedule":
      return (
        <section className="card-list">
          <h2>{component.data.title}</h2>
          {component.components?.map((child) => (
            <LayoutRenderer key={child.id} component={child} />
          ))}
        </section>
      );

    case "SessionCard":
      return (
        <article className="card">
          <h3>{component.data.title}</h3>
          {component.data.subtitle && <p><strong>{component.data.subtitle}</strong></p>}
          <p>{component.data.description}</p>
          <p>{component.data.room}</p>
          {component.data.speaker && (
            <p>
              Speaker: {component.data.speaker.name}, {component.data.speaker.title}
            </p>
          )}
        </article>
      );

    default:
      return null;
  }
}