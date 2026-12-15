import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { TimelineItem } from "@/components/TimelineItem";
import { Seo } from "@/components/Seo";
import { useEffect } from "react";

const Experience = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <section
      aria-label="Work Experience"
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <Seo routeKey="experience" />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My professional journey and key milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-0">
          {experiences.map((experience, index) => (
            <TimelineItem
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
