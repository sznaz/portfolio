import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/sznaz', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/shinas-s-9723ba294', label: 'LinkedIn' },
    // { icon: X, href: 'https://x.com/S14Shinas', label: 'Twitter' },
    { icon: Mail, href: 'mailto:shinasmuhammed12@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
