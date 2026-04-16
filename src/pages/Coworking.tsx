import { motion } from "framer-motion";
import { Wifi, Users, Monitor, Coffee, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import coworkingImg from "@/assets/coworking.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const features = [
  { icon: Wifi, title: "Internet haut débit", desc: "Connexion fibre optique rapide et stable." },
  { icon: Monitor, title: "Équipements modernes", desc: "Bureaux ergonomiques, écrans et imprimantes." },
  { icon: Users, title: "Networking", desc: "Rencontrez d'autres professionnels et entrepreneurs." },
  { icon: Coffee, title: "Espace détente", desc: "Café, thé et espace de pause à disposition." },
  { icon: MapPin, title: "Emplacement central", desc: "Situé au cœur de Kinshasa, facilement accessible." },
  { icon: Clock, title: "Accès flexible", desc: "Horaires étendus pour s'adapter à votre rythme." },
];

const Coworking = () => {
  return (
    <Layout>
      <section className="bg-navy">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Coworking</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy-foreground mt-2 mb-4">
              Un espace professionnel pour vos ambitions
            </h1>
            <p className="text-navy-foreground/70 text-lg font-body max-w-2xl">
              Travaillez dans un cadre stimulant et professionnel, équipé de tout ce dont vous avez besoin.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <img src={coworkingImg} alt="Espace de coworking ConseilPro" className="rounded-2xl shadow-card w-full" loading="lazy" width={1280} height={720} />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Votre bureau, à la demande</h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                Notre espace de coworking offre un environnement de travail premium au cœur de Kinshasa. Que vous soyez freelance, startup ou entreprise en croissance, profitez d'un cadre professionnel avec tous les services inclus.
              </p>
              <div className="bg-secondary/50 rounded-xl p-6 border border-border">
                <h3 className="font-heading font-semibold text-foreground mb-3">Tarifs</h3>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between"><span className="text-muted-foreground">Journée</span><span className="font-semibold text-foreground">15 $</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Semaine</span><span className="font-semibold text-foreground">60 $</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Mois</span><span className="font-semibold text-foreground">200 $</span></div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="bg-card rounded-xl p-6 shadow-soft border border-border text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-muted-foreground text-sm font-body">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body px-8">
                Réserver un espace
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Coworking;
