import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';

const colorMap = {
  success: 'text-[#00C896]',
  warning: 'text-[#FFB347]',
  danger: 'text-[#FF4D6D]',
  default: 'text-[#F0F4FF]',
};

export default function KPICard({ item, index = 0 }) {
  const isUp = item.change > 0;
  const tone = item.isSuccess ? 'success' : item.isWarning ? 'warning' : item.isDanger ? 'danger' : 'default';

  return (
    <motion.div
      className="glass-card p-6 flex flex-col gap-2"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <p className="label-caption">{item.label}</p>
      <div className={colorMap[tone]}>
        <AnimatedNumber value={item.value} prefix={item.prefix || ''} format={item.format || 'number'} />
      </div>
      <div className="flex items-center gap-1.5">
        {isUp ? (
          <TrendingUp className="w-4 h-4 text-[#00C896]" />
        ) : (
          <TrendingDown className="w-4 h-4 text-[#FF4D6D]" />
        )}
        <span className={`text-sm font-semibold ${isUp ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
          {isUp ? '+' : ''}{item.change}%
        </span>
        <span className="text-xs text-[#8892B0] ml-1">{item.changeLabel || 'vs last month'}</span>
      </div>
    </motion.div>
  );
}
