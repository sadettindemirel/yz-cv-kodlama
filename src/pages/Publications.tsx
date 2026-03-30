import { motion } from "motion/react";
import { Book, FileText, Globe } from "lucide-react";
import { useAppContext } from "../contexts/AppContext";

export function Publications() {
  const { t } = useAppContext();
  const categories = t("publications.categories");
  const projects = t("publications.projects");

  const icons = [Globe, Book, FileText];

  return (
    <div className="space-y-12 py-8 md:py-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">{t("publications.title")}</h1>
        <div className="h-1 w-20 bg-primary rounded-full" />
        <p className="text-lg text-muted-foreground max-w-2xl">
          {t("publications.subtitle")}
        </p>
        <div className="pt-4">
          <a
            href="https://scholar.google.com/citations?user=wQpGDFQAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {t("publications.scholarBtn")}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-2 h-4 w-4"
            >
              <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="grid gap-8">
        {categories.map((pub: any, index: number) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-semibold flex items-center gap-2">
                      {pub.name}
                      <span className="inline-flex items-center justify-center rounded-full bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground">
                        {pub.items.length}
                      </span>
                    </h2>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    {pub.items.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <section className="space-y-8 pt-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">{t("publications.projectsTitle")}</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-border bg-card p-6 shadow-sm hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-muted-foreground">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
