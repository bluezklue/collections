import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";

interface CollectionCardProps {
  title: string;
  description: string;
  imageUrl: string;
  collectionUrl: string;
  index: number;
}

export const CollectionCard = ({
  title,
  description,
  imageUrl,
  collectionUrl,
  index,
}: CollectionCardProps) => {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -30]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, index % 2 === 0 ? 15 : -15]);

  return (
    <motion.div
      ref={ref}
      style={{
        y,
        opacity,
        scale,
        rotateX,
        rotateZ,
        transformPerspective: 1200,
      }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <div className="relative bg-gradient-card backdrop-blur-xl border border-glass-border rounded-3xl overflow-hidden shadow-card hover:shadow-glow-lg transition-all duration-500">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10" />

        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image Section */}
          <motion.div
            className="relative aspect-square rounded-2xl overflow-hidden"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>

          {/* Content Section */}
          <div className="flex flex-col justify-center space-y-6">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-nft-glow via-nft-glow-secondary to-nft-glow-accent">
              {title}
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              {description}
            </p>

            <div>
              <Button
                asChild
                variant="default"
                size="lg"
                className="relative overflow-hidden group/btn bg-nft-glow hover:bg-nft-glow/90 text-primary-foreground font-bold rounded-full px-8 py-6 text-lg shadow-glow"
              >
                <a href={collectionUrl} target="_blank" rel="noopener noreferrer">
                  <span className="relative z-10">View Collection</span>
                  <motion.div
                    className="absolute inset-0 bg-nft-glow-secondary"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
