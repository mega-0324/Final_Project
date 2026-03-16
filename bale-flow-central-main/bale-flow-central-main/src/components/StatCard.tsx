import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  index?: number;
}

const StatCard = ({ label, value, icon: Icon, index = 0 }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.3 }}
    className="stat-card"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="stat-value">{value}</p>
        <p className="stat-label">{label}</p>
      </div>
      <div className="p-2 rounded-md bg-muted">
        <Icon size={18} className="text-muted-foreground" />
      </div>
    </div>
  </motion.div>
);

export default StatCard;
