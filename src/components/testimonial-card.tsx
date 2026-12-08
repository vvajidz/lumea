import { BadgeCheck, Quote, Star } from "lucide-react";
import { type Testimonial } from "@/lib/clinic-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="flex h-full flex-col justify-between border-border/80 bg-card p-6 shadow-xs transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
      <CardContent className="space-y-4 p-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-[#C18952]">
            {Array.from({ length: testimonial.rating }).map((_, idx) => (
              <Star key={idx} className="size-4 fill-current" />
            ))}
          </div>
          {testimonial.verified && (
            <Badge
              variant="secondary"
              className="gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
            >
              <BadgeCheck className="size-3.5" />
              Verified Client
            </Badge>
          )}
        </div>

        <div className="relative">
          <Quote className="mb-2 size-5 text-[#B68963]/50" />
          <p className="text-sm leading-relaxed text-foreground/90">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
        </div>
      </CardContent>

      <div className="mt-5 space-y-3 border-t border-border/70 pt-4">
        <div className="rounded-lg bg-secondary/70 px-3 py-2 text-xs font-medium text-primary">
          Result: {testimonial.outcome}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <p className="font-semibold text-foreground">
              {testimonial.patientName}
            </p>
            <p className="text-muted-foreground">
              {testimonial.patientLocation}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="font-medium text-foreground/85">
              {testimonial.treatment}
            </p>
            <p className="text-muted-foreground">{testimonial.visitDate}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
