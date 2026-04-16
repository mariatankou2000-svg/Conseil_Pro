import { motion } from "framer-motion";
import { Calculator, BarChart3, FileText, Users, Building, Briefcase, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const services = [
  {
    icon: Calculator,
    title: "Comptabilité générale et analytique",
    desc: "Nous assurons la tenue de votre comptabilité avec rigueur et précision, de la saisie des écritures à l'établissement des états financiers.",
    benefits: ["Tenue comptable complète", "États financiers conformes", "Reporting mensuel", "Accompagnement audit"],
  },
  {
    icon: BarChart3,
    title: "Contrôle de gestion",
    desc: "Pilotez votre performance grâce à nos outils de contrôle de gestion et tableaux de bord décisionnels adaptés à votre activité.",
    benefits: ["Tableaux de bord sur-mesure", "Analyse des écarts", "Budgets prévisionnels", "Indicateurs de performance"],
  },
  {
    icon: FileText,
    title: "Conseil fiscal et optimisation",
    desc: "Optimisez votre charge fiscale en toute conformité grâce à notre expertise en droit fiscal et nos stratégies d'optimisation éprouvées.",
    benefits: ["Déclarations fiscales", "Optimisation légale", "Veille réglementaire", "Assistance contrôle fiscal"],
  },
  {
    icon: Users,
    title: "Placement de personnel qualifié",
    desc: "Trouvez les profils comptables et financiers dont vous avez besoin grâce à notre réseau de professionnels qualifiés et expérimentés.",
    benefits: ["Recrutement ciblé", "Profils vérifiés", "Intérim et CDI", "Suivi d'intégration"],
  },
  {
    icon: Building,
    title: "Espace de coworking",
    desc: "Travaillez dans un cadre professionnel et stimulant avec tous les équipements nécessaires à votre productivité.",
    benefits: ["Internet haut débit", "Salles de réunion", "Cadre professionnel", "Networking"],
  },
  {
    icon: Briefcase,
    title: "Accompagnement création d'entreprise",
    desc: "De l'idée au lancement, nous vous accompagnons dans toutes les étapes de la création et de la gestion de votre entreprise.",
    benefits: ["Business plan", "Formalités juridiques", "Choix du statut", "Stratégie de lancement"],
  },
];

const Services = () => {
  return (
    <Layout>
      <section className="bg-navy">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Nos services</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy-foreground mt-2 mb-4">
              Des solutions sur-mesure pour chaque besoin
            </h1>
            <p className="text-navy-foreground/70 text-lg font-body max-w-2xl">
              Découvrez notre gamme complète de services destinés aux entreprises, entrepreneurs et professionnels.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto space-y-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="bg-card rounded-2xl p-8 shadow-soft border border-border grid md:grid-cols-3 gap-6 items-start"
            >
              <div className="md:col-span-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-3">{s.title}</h2>
                <p className="text-muted-foreground font-body leading-relaxed">{s.desc}</p>
              </div>
              <div>
                <h4 className="font-body font-semibold text-foreground text-sm mb-3">Ce que nous offrons :</h4>
                <ul className="space-y-2">
                  {s.benefits.map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm font-body text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-primary">
        <div className="container-narrow mx-auto section-padding text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">
            Besoin d'un service personnalisé ?
          </h2>
          <p className="text-primary-foreground/80 font-body mb-8 max-w-xl mx-auto">
            Chaque entreprise est unique. Contactez-nous pour une solution adaptée à vos besoins spécifiques.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-body px-8">
              Demander un devis <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
