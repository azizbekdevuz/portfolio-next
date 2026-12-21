import { ArrowRight, ArrowUpRight, Database } from "lucide-react";
import { caseLabels } from "@/content/case-evidence";
import { caseSystems } from "@/content/case-systems";
import type { ProjectSlug } from "@/content/transit";
import type { Locale } from "@/i18n/config";

export function CaseSystem({ slug, locale }: { slug: ProjectSlug; locale: Locale }) {
  const system = caseSystems[slug];
  const labels = caseLabels;

  return (
    <div className="case-system">
      <section aria-labelledby="architecture" className="case-section">
        <div className="case-section-head">
          <h2 id="architecture">{labels.architecture[locale]}</h2>
          {system.source && <a className="case-source" href={system.source}>{labels.source[locale]} <ArrowUpRight size={15} aria-hidden /></a>}
        </div>
        <div className="system-diagram">
          {system.lanes.map(({ label, steps }) => (
            <div className="system-lane" key={label.en}>
              <h3>{label[locale]}</h3>
              <ol className="system-flow">
                {steps.map(([name, note], index) => (
                  <li key={name.en}>
                    <i aria-hidden="true" />
                    <strong>{name[locale]}</strong>
                    <span>{note[locale]}</span>
                    {index < steps.length - 1 && <ArrowRight className="system-arrow" size={17} aria-hidden />}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
      {system.model && (
        <section aria-labelledby="relationships" className="case-section">
          <div className="case-section-head">
            <h2 id="relationships">{labels.model[locale]}</h2>
            {system.model.source && <a className="case-source" href={system.model.source}>{labels.schema[locale]} <ArrowUpRight size={15} aria-hidden /></a>}
          </div>
          <ul className="relation-board">
            {system.model.relations.map(([parent, cardinality, child, field]) => (
              <li key={`${child}.${field}`}>
                <div className="relation-entity"><Database size={16} aria-hidden /><code>{parent}</code></div>
                <div className="relation-edge"><span>{cardinality}</span><code>{field}</code></div>
                <div className="relation-entity"><Database size={16} aria-hidden /><code>{child}</code></div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
