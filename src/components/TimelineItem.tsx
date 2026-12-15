import { motion } from 'framer-motion';
import { Experience } from '@/data/portfolio';

interface TimelineItemProps {
  experience: Experience;
  index: number;
}

export const TimelineItem = ({ experience, index }: TimelineItemProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative pl-8 pb-12 border-l-2 border-border last:pb-0"
    >
      {/* Timeline Dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.2 }}
        className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="glass rounded-lg p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <h2 className="text-xl font-semibold">{experience.role}</h2>
          <time className="text-sm text-muted-foreground">{experience.period}</time>
        </div>
        <p className="text-accent font-medium mb-3">{experience.company}</p>
        <p className="text-muted-foreground">{experience.description}</p>
      </div>
    </motion.article>
  );
};
