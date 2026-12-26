import { Sparkles, Users } from "lucide-react";

type ActivityRole = {
  title: string;
  period: string;
  responsibilities: string[];
};

type ActivityOrganization = {
  name: string;
  roles: ActivityRole[];
};

const activities: ActivityOrganization[] = [
  {
    name: "Hult Prize at IUBAT",
    roles: [
      {
        title: "Logistics Coordinator",
        period: "2025",
        responsibilities: [
          "Coordinated event logistics and operational arrangements to ensure smooth execution.",
          "Managed resources, materials, and logistical requirements for organisational activities.",
          "Collaborated with team members to maintain efficient event operations.",
        ],
      },
      {
        title: "General Member",
        period: "2024",
        responsibilities: [
          "Actively participated in organisational initiatives and activities.",
          "Supported event planning, coordination, and execution.",
          "Collaborated with team members to achieve organisational objectives.",
        ],
      },
    ],
  },
  {
    name: "Volunteer for Bangladesh (Youth Wing of JAAGO Foundation)",
    roles: [
      {
        title: "President, Rangpur Division",
        period: "2026–2027",
        responsibilities: [
          "Lead the overall strategic direction, leadership, and governance of the Rangpur Division.",
          "Oversee volunteer operations and organisational activities across all 8 districts.",
          "Coordinate with district leadership teams to ensure effective implementation of organisational initiatives.",
          "Strengthen inter-district collaboration, leadership development, and volunteer engagement.",
          "Monitor organisational performance and support the growth and development of the division.",
        ],
      },
      {
        title: "General Secretary, Rangpur Division",
        period: "2025–2026",
        responsibilities: [
          "Managed administrative and operational activities of the Rangpur Division.",
          "Supervised volunteer initiatives and coordinated activities across 8 districts.",
          "Maintained communication and collaboration among district and divisional leadership teams.",
          "Supported strategic planning, programme implementation, and organisational development.",
        ],
      },
      {
        title: "President, Gaibandha District",
        period: "2022",
        responsibilities: [
          "Led district-level organisational operations and volunteer activities.",
          "Planned, coordinated, and supervised community development initiatives.",
          "Provided leadership and guidance to district board members and volunteers.",
          "Strengthened teamwork and organisational engagement.",
        ],
      },
      {
        title: "Vice-President, Gaibandha District",
        period: "2021",
        responsibilities: [
          "Assisted the President in managing district-level operations and activities.",
          "Coordinated volunteer projects and organisational initiatives.",
          "Supported team development and provided guidance to members.",
          "Contributed to effective communication and organisational coordination.",
        ],
      },
      {
        title: "Human Resources Officer, Gaibandha District",
        period: "2020",
        responsibilities: [
          "Coordinated volunteer recruitment and member onboarding activities.",
          "Assisted in organising training and development programmes.",
          "Maintained member engagement and supported team coordination.",
          "Contributed to building an active and efficient volunteer team.",
        ],
      },
    ],
  },
  {
    name: "Gramshop",
    roles: [
      {
        title: "Community Entrepreneur",
        period: "2020–2022",
        responsibilities: [
          "Participated in community-based entrepreneurial activities.",
          "Supported local business initiatives and community engagement.",
          "Contributed to promoting entrepreneurship and economic opportunities.",
        ],
      },
    ],
  },
];

export default function Extracurricular() {
  return (
    <section id="activities" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-secondary/20 bg-secondary/5 text-secondary text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Beyond the Classroom
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Extracurricular Activities
          </h2>
          <p className="text-sm text-muted">
            Clubs, volunteering, and community activities.
          </p>
          <div className="h-1 w-12 bg-secondary mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {activities.map((activity) => (
            <article
              key={activity.name}
              className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-foreground pt-2">
                  {activity.name}
                </h3>
              </div>

              <div className="mt-6 space-y-6">
                {activity.roles.map((role, index) => (
                  <div
                    key={`${role.title}-${role.period}`}
                    className={index > 0 ? "border-t border-border pt-6" : ""}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h4 className="font-semibold text-foreground">
                        {role.title}
                      </h4>
                      <span className="text-xs font-semibold text-secondary">
                        {role.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2 pl-5 list-disc text-sm text-muted leading-relaxed marker:text-secondary">
                      {role.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
