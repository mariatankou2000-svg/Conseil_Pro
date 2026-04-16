import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const articles = [
  { title: "5 erreurs courantes en comptabilité d'entreprise", excerpt: "Découvrez les pièges les plus fréquents et comment les éviter pour une gestion financière saine.", date: "12 Avr 2026", category: "Comptabilité" },
  { title: "Comment optimiser votre fiscalité en toute légalité", excerpt: "Les stratégies d'optimisation fiscale que tout entrepreneur devrait connaître.", date: "8 Avr 2026", category: "Fiscalité" },
  { title: "Le contrôle de gestion : un levier de performance", excerpt: "Pourquoi le contrôle de gestion est essentiel pour piloter votre entreprise efficacement.", date: "2 Avr 2026", category: "Gestion" },
  { title: "Créer son entreprise : les étapes clés", excerpt: "Guide pratique pour lancer votre activité avec les bonnes bases juridiques et financières.", date: "25 Mar 2026", category: "Entrepreneuriat" },
  { title: "Les avantages du coworking pour les PME", excerpt: "Pourquoi de plus en plus d'entreprises choisissent le coworking comme mode de travail.", date: "18 Mar 2026", category: "Coworking" },
  { title: "Formation continue : un investissement rentable", excerpt: "Comment la formation professionnelle booste la productivité et la compétitivité.", date: "10 Mar 2026", category: "Formation" },
];

const Blog = () => {
  return (
    <Layout>
      <section className="bg-navy">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Blog & Actualités</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy-foreground mt-2 mb-4">
              Conseils et actualités
            </h1>
            <p className="text-navy-foreground/70 text-lg font-body max-w-2xl">
              Restez informé avec nos articles sur la comptabilité, la fiscalité et la gestion d'entreprise.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <motion.article key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="bg-card rounded-xl overflow-hidden shadow-soft border border-border group cursor-pointer hover:shadow-card transition-shadow">
                <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-body font-medium">{a.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-3">
                    <Calendar className="w-3.5 h-3.5" /> {a.date}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{a.title}</h3>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed mb-4">{a.excerpt}</p>
                  <span className="text-primary text-sm font-body font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Lire la suite <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
