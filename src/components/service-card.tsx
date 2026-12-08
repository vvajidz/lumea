import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { cn } from "cn";
import { formatCurrency, type ClinicService } from "@/lib/clinic-data";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ServiceCardProps {
  service: ClinicService;
  compact?: boolean;
}

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  return (
    <Card className="group flex h-full flex-col justify-between border-border/80 bg-card transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-center justify-between gap-2">
          <Badge
            variant="secondary"
            className="rounded-full bg-secondary px-3 py-0.5 text-xs font-medium text-primary"
          >
            {service.categoryLabel}
          </Badge>
          {service.popular && (
            <Badge className="rounded-full bg-[#B68963]/15 px-2.5 py-0.5 text-xs font-medium text-[#8C5E3A] hover:bg-[#B68963]/20">
              <Sparkles className="mr-1 size-3" />
              Most Requested
            </Badge>
          )}
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <CardTitle className="font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              {service.name}
            </CardTitle>
            <p className="mt-1 text-xs font-medium text-[#8C5E3A] sm:text-sm">
              {service.tagline}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-lg font-bold text-primary sm:text-xl">
              {formatCurrency(service.price)}
            </p>
            {service.originalPrice && (
              <p className="text-xs text-muted-foreground line-through">
                {formatCurrency(service.originalPrice)}
              </p>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-secondary/55 p-3 text-xs">
          <div className="flex items-center gap-1.5 text-foreground/85">
            <Clock className="size-3.5 text-primary" />
            <span>{service.durationMin} mins</span>
          </div>
          <div className="text-right font-medium text-foreground/85">
            {service.downtime}
          </div>
        </div>

        {!compact && (
          <>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Clinical Benefits
              </p>
              <ul className="space-y-1.5">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                  >
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {service.idealFor.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </>
        )}
      </CardContent>

      <CardFooter className="border-t border-border/60 bg-secondary/20 pt-4">
        <div className="flex w-full flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <span className="text-xs text-muted-foreground">
            Plan: <strong className="text-foreground">{service.recommendedSessions}</strong>
          </span>
          <Link
            href={`/book?service=${service.id}`}
            className={cn(
              buttonVariants({ size: "sm" }),
              "group/btn h-9 justify-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-sm sm:h-8"
            )}
          >
            Book Treatment
            <ArrowRight className="ml-1 size-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
