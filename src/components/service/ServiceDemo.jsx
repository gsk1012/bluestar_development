import { useState } from "react";

const examples = {
  nl: {
    webapp: {
      title: "Projectplanning",
      hint: "Vink een taak af om de voortgang bij te werken.",
      tasks: ["Locatie vastleggen", "Programma samenstellen", "Uitnodigingen versturen", "Gastenlijst controleren"],
    },
    portal: {
      title: "Mijn verbouwing",
      hint: "Bekijk de voortgang, documenten en facturen van dit project.",
      views: [
        ["Project", ["Ontwerp", "Goedgekeurd"], ["Schilderwerk", "In uitvoering"], ["Oplevering", "Gepland"]],
        ["Bestanden", ["Plattegrond", "PDF · 1,2 MB"], ["Kleuradvies", "PDF · 860 KB"], ["Werkplanning", "PDF · 240 KB"]],
        ["Facturen", ["Aanbetaling", "Betaald"], ["Tweede termijn", "Openstaand"], ["Eindafrekening", "Na oplevering"]],
      ],
    },
    maintenance: {
      title: "Onderhoudsrapport",
      hint: "Kies een onderdeel om de laatste controles te bekijken.",
      views: [
        ["Updates", ["Software", "Bijgewerkt"], ["Beveiligingspatches", "Geïnstalleerd"], ["Contactformulier", "Getest"]],
        ["Back-ups", ["Websitebestanden", "Opgeslagen"], ["Database", "Opgeslagen"], ["Hersteltest", "Geslaagd"]],
        ["Hosting", ["Domeinnaam", "Actief"], ["SSL-certificaat", "Geldig"], ["CDN", "Actief"]],
      ],
    },
  },
  en: {
    webapp: {
      title: "Project planner",
      hint: "Check off a task to update the progress.",
      tasks: ["Book the venue", "Plan the programme", "Send invitations", "Confirm the guest list"],
    },
    portal: {
      title: "My renovation",
      hint: "Check the progress, documents and invoices for this project.",
      views: [
        ["Project", ["Design", "Approved"], ["Painting", "In progress"], ["Handover", "Scheduled"]],
        ["Files", ["Floor plan", "PDF · 1.2 MB"], ["Colour guide", "PDF · 860 KB"], ["Schedule", "PDF · 240 KB"]],
        ["Invoices", ["Deposit", "Paid"], ["Second instalment", "Outstanding"], ["Final invoice", "At handover"]],
      ],
    },
    maintenance: {
      title: "Maintenance report",
      hint: "Choose a category to see the latest checks.",
      views: [
        ["Updates", ["Software", "Updated"], ["Security patches", "Installed"], ["Contact form", "Tested"]],
        ["Backups", ["Website files", "Saved"], ["Database", "Saved"], ["Restore test", "Passed"]],
        ["Hosting", ["Domain", "Active"], ["SSL certificate", "Valid"], ["CDN", "Active"]],
      ],
    },
  },
};

function Planner({ tasks }) {
  const [done, setDone] = useState([true, true, false, false]);
  const percent = Math.round(done.filter(Boolean).length / tasks.length * 100);
  return (
    <>
      <div className="my-4 flex items-center gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-bone">
          <div className="h-full bg-brand motion-safe:transition-all" style={{ width: percent + "%" }} />
        </div>
        <output className="font-bold tabular-nums text-brand">{percent}%</output>
      </div>
      {tasks.map((task, i) => (
        <label key={task} className="flex cursor-pointer items-center gap-3 border-t border-line py-3">
          <input type="checkbox" className="h-5 w-5 shrink-0 accent-brand"
            checked={done[i]} onChange={() => setDone(prev => prev.map((v, j) => i === j ? !v : v))} />
          <span className={done[i] ? "text-ink-soft line-through" : ""}>{task}</span>
        </label>
      ))}
    </>
  );
}

function Report({ views }) {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className="my-5 flex flex-wrap gap-1">
        {views.map(([name], i) => (
          <button type="button" key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}
            className={`min-h-11 flex-auto rounded-full px-2 text-sm font-semibold ${selected === i ? "bg-brand text-white" : "bg-bone hover:bg-line"}`}>
            {name}
          </button>
        ))}
      </div>
      <dl aria-live="polite" aria-atomic="true">
        {views[selected].slice(1).map(([label, value]) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-3 border-t border-line py-4">
            <dt>{label}</dt>
            <dd className="font-semibold text-brand-deep">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function ServiceDemo({ kind, lang }) {
  const demo = examples[lang][kind];
  return (
    <aside className="overflow-hidden rounded-card bg-ground text-ink shadow-lift" aria-label={demo.title}>
      <div className="flex items-center justify-between bg-bone px-6 py-3 text-sm font-semibold">
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map(n => <span key={n} className="h-2 w-2 rounded-full bg-ink/30" />)}
        </span>
        {lang === "nl" ? "Interactief voorbeeld" : "Interactive demo"}
      </div>
      <div className="p-5 sm:p-8">
        <h3 className="text-2xl sm:text-3xl">{demo.title}</h3>
        <p className="mt-2 text-ink-soft">{demo.hint}</p>
        {demo.tasks ? <Planner tasks={demo.tasks} /> : <Report views={demo.views} />}
      </div>
    </aside>
  );
}
