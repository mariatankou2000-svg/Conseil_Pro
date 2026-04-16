import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Contact = () => {
  const [formData, setFormData] = useState({ nom: "", email: "", telephone: "", sujet: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nom.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({ title: "Erreur", description: "Veuillez remplir tous les champs obligatoires.", variant: "destructive" });
      return;
    }
    toast({ title: "Message envoyé !", description: "Nous vous répondrons dans les plus brefs délais." });
    setFormData({ nom: "", email: "", telephone: "", sujet: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/243000000000?text=${encodeURIComponent("Bonjour, je souhaite obtenir plus d'informations sur vos services.")}`;

  return (
    <Layout>
      <section className="bg-navy">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-body text-sm font-semibold uppercase tracking-wider">Contact</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy-foreground mt-2 mb-4">
              Parlons de votre projet
            </h1>
            <p className="text-navy-foreground/70 text-lg font-body max-w-2xl">
              Notre équipe est à votre écoute pour répondre à toutes vos questions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="bg-card rounded-2xl p-8 shadow-card border border-border">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Envoyez-nous un message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nom" className="font-body text-sm">Nom complet *</Label>
                      <Input id="nom" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} placeholder="Votre nom" maxLength={100} className="font-body" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="font-body text-sm">Email *</Label>
                      <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="votre@email.com" maxLength={255} className="font-body" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="telephone" className="font-body text-sm">Téléphone</Label>
                      <Input id="telephone" value={formData.telephone} onChange={(e) => setFormData({ ...formData, telephone: e.target.value })} placeholder="+243 ..." maxLength={20} className="font-body" />
                    </div>
                    <div>
                      <Label htmlFor="sujet" className="font-body text-sm">Sujet</Label>
                      <Input id="sujet" value={formData.sujet} onChange={(e) => setFormData({ ...formData, sujet: e.target.value })} placeholder="Objet de votre message" maxLength={200} className="font-body" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message" className="font-body text-sm">Message *</Label>
                    <Textarea id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Décrivez votre besoin..." maxLength={1000} rows={5} className="font-body" />
                  </div>
                  <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body px-8">
                    <Send className="w-4 h-4 mr-2" /> Envoyer le message
                  </Button>
                </form>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp} className="bg-card rounded-xl p-6 shadow-soft border border-border">
                <h3 className="font-heading font-semibold text-foreground mb-4">Coordonnées</h3>
                <ul className="space-y-4 text-sm font-body">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>123 Avenue des Affaires, Gombe, Kinshasa, RDC</span>
                  </li>
                  <li className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <span>+243 000 000 000</span>
                  </li>
                  <li className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="w-5 h-5 text-primary shrink-0" />
                    <span>contact@conseilpro.com</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} variants={fadeUp}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-[hsl(142,70%,40%)] text-primary-foreground hover:bg-[hsl(142,70%,35%)] font-body">
                    <MessageCircle className="w-4 h-4 mr-2" /> Discuter sur WhatsApp
                  </Button>
                </a>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} variants={fadeUp} className="rounded-xl overflow-hidden shadow-soft border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15916.258412752693!2d15.3070!3d-4.3250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a6a33c0c1234567%3A0x1234567890abcdef!2sGombe%2C%20Kinshasa!5e0!3m2!1sfr!2scd!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation ConseilPro"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
