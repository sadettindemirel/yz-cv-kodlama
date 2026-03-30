import { motion } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { useAppContext } from "../contexts/AppContext";

export function Resume() {
  const { t } = useAppContext();
  const education = t("resume.edu");
  const experience = t("resume.exp");

  return (
    <div className="space-y-12 py-8 md:py-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">{t("resume.title")}</h1>
        <div className="h-1 w-20 bg-primary rounded-full" />
        <p className="text-lg text-muted-foreground max-w-2xl">
          {t("resume.subtitle")}
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        {/* Education */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-semibold">{t("resume.education")}</h2>
          </div>

          <div className="relative border-l border-muted-foreground/20 ml-5 space-y-8">
            {education.map((item: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8"
              >
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-primary">{item.year}</span>
                  <h3 className="text-xl font-bold">{item.degree}</h3>
                  <span className="text-lg font-medium text-foreground/80">{item.field}</span>
                  <span className="text-muted-foreground">{item.institution}</span>
                  {item.description && (
                    <p className="mt-2 text-sm text-muted-foreground/90 italic">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Briefcase className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-semibold">{t("resume.experience")}</h2>
          </div>

          <div className="relative border-l border-muted-foreground/20 ml-5 space-y-8">
            {experience.map((item: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="relative pl-8"
              >
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-primary">{item.year}</span>
                  <h3 className="text-xl font-bold">{item.role}</h3>
                  <span className="text-lg font-medium text-foreground/80">{item.institution}</span>
                  <span className="text-muted-foreground">{item.department}</span>
                  {item.description && (
                    <p className="mt-2 text-sm text-muted-foreground/90">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
