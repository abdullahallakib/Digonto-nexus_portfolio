import { Mail, MapPin, Clock } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/constants";

export function ContactInfoCard() {
  const items = [
    { icon: Mail, label: "Email us", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: Clock, label: "Response time", value: "Within one business day" },
    { icon: MapPin, label: "Team", value: "Distributed across US & EU time zones" },
  ];

  return (
    <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 sm:p-8">
      <h3 className="text-h4 font-semibold">Other ways to reach us</h3>
      <div className="flex flex-col gap-5">
        {items.map((item) => (
          <div key={item.label} className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <item.icon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="text-sm font-medium hover:text-primary">
                  {item.value}
                </a>
              ) : (
                <p className="text-sm font-medium">{item.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
