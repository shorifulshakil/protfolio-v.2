import { Briefcase, Sparkles } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-card/20 border-y border-border/50 relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Career Journey
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Work Experience
          </h2>
          <p className="text-sm text-muted">
            Professional roles, responsibilities, and accomplishments.
          </p>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-3xl mx-auto">
          <article className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground">
                  Youth Leadership Ambassador
                </h3>
                <p className="text-sm text-muted mt-1">
                  EZZY Group · August 2026 – December 2026
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 pl-5 list-disc text-sm text-muted leading-relaxed marker:text-primary">
              <li>
                Manage the organisation’s social media platforms and digital
                communication activities.
              </li>
              <li>
                Develop and maintain a consistent and professional online brand
                presence.
              </li>
              <li>
                Coordinate with the IT team to provide technical and
                operational support.
              </li>
              <li>
                Support digital marketing campaigns, page promotion, and
                audience engagement.
              </li>
              <li>
                Contribute to organisational growth through digital initiatives
                and teamwork.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
