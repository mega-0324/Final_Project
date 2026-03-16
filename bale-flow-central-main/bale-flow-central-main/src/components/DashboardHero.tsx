import { motion } from "framer-motion";

interface DashboardHeroProps {
  title: string;
  subtitle: string;
  image?: string;
}

const DashboardHero = ({ title, subtitle, image = "/images/textile-bales.jpg" }: DashboardHeroProps) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="relative rounded-xl overflow-hidden mb-8 h-40"
  >
    <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
    <div className="relative z-10 flex flex-col justify-end h-full p-6">
      <h1 className="text-2xl font-bold text-primary-foreground">{title}</h1>
      <p className="text-primary-foreground/70 text-sm mt-1">{subtitle}</p>
    </div>
  </motion.div>
);

export default DashboardHero;
