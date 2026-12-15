import { motion } from 'framer-motion';
import { Briefcase, Mail } from 'lucide-react';
import { skills } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import shinassImg from '@/assets/avatarme.webp';
import { Seo } from '@/components/Seo';

const About = () => {
  const skillsByCategory = {
    frontend: skills.filter(s => s.category === 'frontend'),
    backend: skills.filter(s => s.category === 'backend'),
    tools: skills.filter(s => s.category === 'tools'),
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <Seo routeKey="about" />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate developer with a love for creating elegant solutions
          </p>
        </motion.div>

        {/* Profile Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="overflow-hidden glass">
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center relative">
                {/* <User className="h-32 w-32 text-accent" /> */}
                <img
                  className='absolute'
                  style={{ width: "70%", bottom: "-20px" }}
                  src={shinassImg}
                  alt="Shinas S — Full-Stack Software Engineer"
                  width={600}
                  height={900}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </Card>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col justify-center space-y-6"
          >
            <h2 className="text-3xl font-bold">Hello! I'm a Full-Stack Developer</h2>
            <p className="text-muted-foreground leading-relaxed">
              With over more than 2 years of experience in web development, I specialize in building
              modern, scalable applications. I'm passionate about clean code, user experience,
              and staying up-to-date with the latest technologies.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing
              to open-source projects, or sharing knowledge with the developer community.
            </p>
            <div className="flex gap-4">
              <Button asChild className="gap-2">
                <Link to="/contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
              <Button variant="outline" asChild className="gap-2">
                <Link to="/experience">
                  <Briefcase className="h-4 w-4" />
                  View Experience
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Frontend Skills */}
            <Card className="glass">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4 text-accent">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {skillsByCategory.frontend.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                    >
                      <Badge variant="secondary">{skill.name}</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Backend Skills */}
            <Card className="glass">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4 text-accent">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {skillsByCategory.backend.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                    >
                      <Badge variant="secondary">{skill.name}</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tools */}
            <Card className="glass">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4 text-accent">Tools & Others</h3>
                <div className="flex flex-wrap gap-2">
                  {skillsByCategory.tools.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                    >
                      <Badge variant="secondary">{skill.name}</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
