import { achievements, bio, contact, earlierRoles, experience } from "./data/experience";

function logoUrl(website: string) {
  const domain = website.replace(/^https?:\/\//, "").split("/")[0];
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {/* Hero */}
        <section className="mb-16 text-center">
          <p className="text-emerald-400/70 text-xs sm:text-sm tracking-widest mb-3">
            {"// whoami"}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-300 mb-4 [text-shadow:0_0_18px_rgba(16,255,170,0.35)]">
            &lt;{contact.name}/&gt;
          </h1>
          <p className="text-base md:text-lg text-emerald-100/70 max-w-2xl mx-auto leading-relaxed mb-6">
            {contact.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-emerald-200/60">
            <span>{contact.location}</span>
            <span>{contact.phone}</span>
            <a href={`mailto:${contact.email}`} className="hover:text-emerald-300 underline underline-offset-4">
              {contact.email}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-emerald-300 underline underline-offset-4">
              {contact.linkedinLabel}
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-emerald-300 underline underline-offset-4">
              {contact.githubLabel}
            </a>
          </div>
        </section>

        {/* Bio */}
        <section className="mb-16">
          <div className="rounded-xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm p-6 sm:p-8 shadow-[0_0_30px_-10px_rgba(16,255,170,0.25)] space-y-4">
            {bio.map((paragraph, i) => (
              <p key={i} className="text-emerald-100/80 leading-relaxed text-sm sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
        
        {/* Professional Experience */}
        <section className="mb-16">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-emerald-300">
            <span className="text-emerald-500/60">$</span> git log --experience
          </h2>
          <div className="relative border-l-2 border-emerald-500/30 ml-2 space-y-8">
            {experience.map((job, i) => (
              <div key={i} className="relative pl-6">
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(16,255,170,0.6)]" />
                <div className="rounded-xl border border-emerald-500/15 bg-black/40 backdrop-blur-sm p-5 sm:p-6 hover:border-emerald-400/40 hover:shadow-[0_0_20px_-6px_rgba(16,255,170,0.35)] transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-emerald-200">
                      {job.website && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={logoUrl(job.website)}
                          alt={`${job.company} logo`}
                          width={20}
                          height={20}
                          className="rounded-sm bg-emerald-50/90 object-contain shrink-0"
                        />
                      )}
                      {job.website ? (
                        <a
                          href={job.website}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-emerald-300 underline underline-offset-4"
                        >
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}
                    </h3>
                    <span className="text-xs text-emerald-400/50 whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-emerald-400 mb-2">
                    {job.role}
                  </p>
                  <p className="text-xs text-emerald-300/50 mb-3">
                    {job.stack}
                  </p>
                  <p className="text-emerald-100/70 leading-relaxed text-sm">
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Earlier Roles */}
        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-emerald-300">
            <span className="text-emerald-500/60">$</span> git log --experience --before=2017 --oneline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {earlierRoles.map((job, i) => (
              <div
                key={i}
                className="rounded-lg border border-emerald-500/15 bg-black/40 backdrop-blur-sm p-4 hover:border-emerald-400/40 transition-all duration-300"
              >
                <h3 className="flex items-center gap-2 font-semibold text-emerald-200">
                  {job.website && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logoUrl(job.website)}
                      alt={`${job.company} logo`}
                      width={18}
                      height={18}
                      className="rounded-sm bg-emerald-50/90 object-contain shrink-0"
                    />
                  )}
                  {job.website ? (
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-emerald-300 underline underline-offset-4"
                    >
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="text-sm text-emerald-400">{job.role}</p>
                <p className="text-xs text-emerald-400/50">{job.period}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="w-full py-8 text-center text-xs sm:text-sm text-emerald-400/40 border-t border-emerald-500/15">
        <p>
          &copy; {new Date().getFullYear()} {contact.name} &middot;{" "}
          <a href={`mailto:${contact.email}`} className="hover:text-emerald-300 underline underline-offset-4">
            {contact.email}
          </a>
        </p>
      </footer>
    </div>
  );
}
