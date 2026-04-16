import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Users, Target, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const formations = [
  { title: "Comptabilité générale", duration: "40h", public: "Débutants & professionnels", objectives: "Maîtriser les fondamentaux de la comptabilité, le plan comptable et les écritures courantes." },
  { title: "Fiscalité pratique", duration: "30h", public: "Comptables & entrepreneurs", objectives: "Comprendre le système fiscal, calculer les impôts et optimiser la charge fiscale." },
  { title: "Contrôle de gestion", duration: "35h", public: "Gestionnaires & managers", objectives: "Mettre en place des outils de pilotage, construire des tableaux de bord et analyser les écarts." },
  { title: "Management de projet", duration: "25h", public: "Chefs de projet & entrepreneurs", objectives: "Planifier, exécuter et suivre un projet avec les méthodologies modernes." },
];

const Formations = () => {
  const [formData, setFormData] = useState({ nom: "", email: "", telephone: "", formation: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nom.trim() || !formData.email.trim() || !formData.formation) {
      toast({ title: "Erreur", description: "Veuillez remplir tous les champs obligatoires.", variant: "destructive" });
      return;
    }
    toast({ title: "Inscription envoyée !", description: "Nous vous contacterons bientôt pour confirmer votre inscription." });
    setFormData({ nom: "", email: "", telephone: "", formation: "" });
  };

  return (
    <Layout>
      <section className="bg-navy">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Formations</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy-foreground mt-2 mb-4">
              Formations pratiques & professionnelles
            </h1>
            <p className="text-navy-foreground/70 text-lg font-body max-w-2xl">
              Développez vos compétences avec nos formations dispensées par des experts du terrain.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {formations.map((f, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="bg-card rounded-xl p-6 shadow-soft border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  <h3 className="font-heading text-xl font-bold text-foreground">{f.title}</h3>
                </div>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{f.objectives}</p>
                <div className="flex flex-wrap gap-4 text-xs font-body text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {f.duration}</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {f.public}</span>
                  <span className="flex items-center gap-1"><Target className="w-3.5 h-3.5" /> Certification</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="max-w-lg mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2 text-center">S'inscrire à une formation</h2>
              <p className="text-muted-foreground text-sm font-body text-center mb-6">Remplissez le formulaire ci-dessous et nous vous contacterons.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="nom" className="font-body text-sm">Nom complet *</Label>
                  <Input id="nom" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} placeholder="Votre nom" maxLength={100} className="font-body" />
                </div>
                <div>
                  <Label htmlFor="email" className="font-body text-sm">Email *</Label>
                  <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="votre@email.com" maxLength={255} className="font-body" />
                </div>
                <div>
                  <Label htmlFor="telephone" className="font-body text-sm">Téléphone</Label>
                  <Input id="telephone" value={formData.telephone} onChange={(e) => setFormData({ ...formData, telephone: e.target.value })} placeholder="+243 ..." maxLength={20} className="font-body" />
                </div>
                <div>
                  <Label className="font-body text-sm">Formation souhaitée *</Label>
                  <Select value={formData.formation} onValueChange={(v) => setFormData({ ...formData, formation: v })}>
                    <SelectTrigger className="font-body"><SelectValue placeholder="Choisir une formation" /></SelectTrigger>
                    <SelectContent>
                      {formations.map((f, i) => (
                        <SelectItem key={i} value={f.title} className="font-body">{f.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body">
                  Envoyer mon inscription
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Formations;
