import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calculator, BarChart3, FileText, Users, Building, GraduationCap, ArrowRight, CheckCircle, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Calculator, title: "Comptabilité", desc: "Comptabilité générale et analytique pour une gestion financière rigoureuse." },
  { icon: BarChart3, title: "Contrôle de gestion", desc: "Pilotage de performance et tableaux de bord décisionnels." },
  { icon: FileText, title: "Conseil fiscal", desc: "Optimisation fiscale et conformité réglementaire." },
  { icon: Users, title: "Placement de personnel", desc: "Recrutement de comptables, financiers et gestionnaires qualifiés." },
  { icon: GraduationCap, title: "Formations", desc: "Formations pratiques en comptabilité, fiscalité et management." },
  { icon: Building, title: "Coworking", desc: "Espaces professionnels équipés pour travailler efficacement." },
];

const testimonials = [
  { name: "Marie K.", role: "Directrice, PME Kinshasa", text: "ConseilPro a transformé notre gestion financière. Leur expertise est remarquable." },
  { name: "Patrick M.", role: "Entrepreneur", text: "Grâce à leurs formations, j'ai pu structurer ma comptabilité dès le lancement." },
  { name: "Sophie L.", role: "DG, Société ABC", text: "Un accompagnement sur-mesure qui nous a permis d'optimiser nos coûts de 30%." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-navy/80" />
        </div>
        <div className="relative container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-body text-sm font-medium mb-6">
              Cabinet de conseil & gestion
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-foreground leading-tight mb-6">
              Votre partenaire stratégique en{" "}
              <span className="text-accent">management</span> et performance
            </h1>
            <p className="text-navy-foreground/80 text-lg sm:text-xl font-body leading-relaxed mb-8 max-w-2xl">
              Comptabilité, contrôle de gestion, conseil fiscal et accompagnement des entreprises. Nous transformons vos défis en opportunités de croissance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-body text-base px-8">
                  Demander un devis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-navy-foreground/30 text-navy-foreground hover:bg-navy-foreground/10 font-body text-base px-8">
                  Nos services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-card border-b border-border">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Entreprises accompagnées" },
              { value: "15+", label: "Années d'expérience" },
              { value: "98%", label: "Clients satisfaits" },
              { value: "50+", label: "Formations dispensées" },
            ].map((stat, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <div className="text-3xl sm:text-4xl font-heading font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-body mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-14">
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Nos services</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2">
              Des solutions complètes pour votre entreprise
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="group bg-card rounded-xl p-6 shadow-soft hover:shadow-card transition-shadow border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="font-body">
                Voir tous nos services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section-padding bg-secondary/50">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Pourquoi nous choisir</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-6">
                L'expertise au service de votre réussite
              </h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-8">
                Depuis plus de 15 ans, nous accompagnons les entreprises dans leur croissance avec des solutions personnalisées et un engagement total envers l'excellence.
              </p>
              <ul className="space-y-4">
                {[
                  "Équipe d'experts certifiés et expérimentés",
                  "Approche personnalisée pour chaque client",
                  "Outils modernes de pilotage et de reporting",
                  "Accompagnement continu et proactif",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 font-body text-foreground">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} variants={fadeUp}>
              <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "30%", label: "Réduction des coûts en moyenne" },
                    { value: "24h", label: "Délai de réponse garanti" },
                    { value: "100%", label: "Confidentialité assurée" },
                    { value: "4.9/5", label: "Note de satisfaction" },
                  ].map((s, i) => (
                    <div key={i} className="text-center p-4">
                      <div className="text-2xl font-heading font-bold text-primary">{s.value}</div>
                      <div className="text-xs text-muted-foreground font-body mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-14">
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Témoignages</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2">
              Ce que disent nos clients
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 shadow-soft border border-border"
              >
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-foreground font-body text-sm leading-relaxed mb-4">{t.text}</p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <div className="font-heading font-semibold text-foreground text-sm">{t.name}</div>
                <div className="text-muted-foreground text-xs font-body">{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="container-narrow mx-auto section-padding text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Prêt à transformer votre gestion ?
          </h2>
          <p className="text-primary-foreground/80 font-body text-lg mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour un diagnostic gratuit et découvrez comment nous pouvons accélérer votre croissance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-body text-base px-8">
                Nous contacter
              </Button>
            </Link>
            <Link to="/formations">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body text-base px-8">
                Voir nos formations
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
