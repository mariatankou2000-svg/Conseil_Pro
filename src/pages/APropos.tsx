import { motion } from "framer-motion";
import { Target, Eye, Heart, Users } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const team = [
  { name: "Jean-Paul M.", role: "Directeur Général", initials: "JP" },
  { name: "Claire B.", role: "Expert-Comptable", initials: "CB" },
  { name: "David K.", role: "Contrôleur de Gestion", initials: "DK" },
  { name: "Sarah N.", role: "Consultante Fiscale", initials: "SN" },
];

const APropos = () => {
  return (
    <Layout>
      <section className="bg-navy">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">À propos</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy-foreground mt-2 mb-4">
              Notre histoire, notre engagement
            </h1>
            <p className="text-navy-foreground/70 text-lg font-body max-w-2xl">
              Depuis plus de 15 ans, ConseilPro accompagne les entreprises dans leur développement avec expertise et passion.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Notre parcours</h2>
              <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                <p>
                  Fondé par des professionnels passionnés de la finance et du management, ConseilPro est né de la volonté d'offrir aux entreprises un accompagnement de proximité, alliant rigueur technique et vision stratégique.
                </p>
                <p>
                  Au fil des années, nous avons élargi notre offre pour répondre aux besoins croissants de nos clients : du conseil fiscal à la formation, en passant par le placement de personnel qualifié et la mise à disposition d'espaces de coworking.
                </p>
                <p>
                  Aujourd'hui, nous sommes fiers d'accompagner plus de 500 entreprises, des startups aux grandes PME, dans leur quête d'excellence opérationnelle.
                </p>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Target, title: "Mission", desc: "Accompagner chaque entreprise vers l'excellence financière et managériale." },
                { icon: Eye, title: "Vision", desc: "Devenir le partenaire de référence en Afrique centrale pour le conseil en gestion." },
                { icon: Heart, title: "Valeurs", desc: "Intégrité, excellence, proximité et innovation au service de nos clients." },
                { icon: Users, title: "Équipe", desc: "Des experts certifiés, passionnés et dévoués à votre réussite." },
              ].map((item, i) => (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="bg-card p-6 rounded-xl shadow-soft border border-border">
                  <item.icon className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-heading font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/50">
        <div className="container-narrow mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-14">
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Notre équipe</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2">Des experts à votre service</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="bg-card rounded-xl p-6 text-center shadow-soft border border-border">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-primary text-xl">{member.initials}</span>
                </div>
                <h3 className="font-heading font-semibold text-foreground">{member.name}</h3>
                <p className="text-muted-foreground text-sm font-body">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default APropos;
