import { motion } from "motion/react";
import { ArrowRight, BookOpen, GraduationCap, Network } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "../contexts/AppContext";

export function Home() {
  const { t } = useAppContext();

  return (
    <div className="flex flex-col gap-12 md:gap-20 py-8 md:py-16">
      {/* Hero Section */}
      <section className="flex flex-col-reverse items-center gap-8 md:flex-row md:justify-between">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Dr. Sadettin Demirel
            </h1>
            <p className="mt-4 text-xl text-muted-foreground font-medium">
              {t("home.title")}
            </p>
            <p className="mt-2 text-lg text-muted-foreground/80">
              {t("home.university")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4 md:justify-start pt-4"
          >
            <Link
              to="/resume"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {t("home.viewResume")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {t("home.contactMe")}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative flex-shrink-0"
        >
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary/40 to-primary/10 blur-2xl" />
          <img
            src="https://i.imgur.com/HgT8sX6.jpg"
            alt="Dr. Sadettin Demirel"
            referrerPolicy="no-referrer"
            className="relative h-64 w-64 rounded-full object-cover shadow-2xl ring-4 ring-background md:h-80 md:w-80"
          />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">{t("home.aboutMe")}</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        
        <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
          <p>{t("home.bio1")}</p>
          <p dangerouslySetInnerHTML={{ __html: t("home.bio2") }} />
          <p>{t("home.bio3")}</p>
        </div>
      </section>

      {/* Areas of Interest */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">{t("home.areasOfInterest")}</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: t("home.areas.newMedia"), icon: Network },
            { title: t("home.areas.dataJournalism"), icon: BookOpen },
            { title: t("home.areas.textMining"), icon: BookOpen },
            { title: t("home.areas.compSocialScience"), icon: GraduationCap },
            { title: t("home.areas.sentimentAnalysis"), icon: Network },
            { title: t("home.areas.socialNetworks"), icon: Network },
          ].map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <area.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">{area.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
