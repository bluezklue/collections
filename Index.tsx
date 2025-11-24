import { motion } from "framer-motion";
import { NFTMarquee } from "@/components/NFTMarquee";
import { CollectionCard } from "@/components/CollectionCard";

const collections = [
  {
    title: "Cosmic Voyagers",
    description: "Journey through the cosmos with this exclusive collection of space-themed NFTs featuring stunning celestial artwork and interstellar phenomena.",
    imageUrl: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&h=600&fit=crop",
    collectionUrl: "#cosmic-voyagers",
  },
  {
    title: "Neon Dreams",
    description: "Dive into a cyberpunk metropolis where vibrant neon lights meet digital art. Each piece captures the essence of a futuristic urban landscape.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop",
    collectionUrl: "#neon-dreams",
  },
  {
    title: "Abstract Dimensions",
    description: "Explore the boundaries of reality with mind-bending abstract art that challenges perception and pushes the limits of digital creativity.",
    imageUrl: "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=600&h=600&fit=crop",
    collectionUrl: "#abstract-dimensions",
  },
  {
    title: "Digital Fauna",
    description: "Witness nature reimagined in the digital realm. A unique collection featuring fantastical creatures and evolved species from parallel dimensions.",
    imageUrl: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=600&h=600&fit=crop",
    collectionUrl: "#digital-fauna",
  },
  {
    title: "Crystalline Realms",
    description: "Discover ethereal landscapes made entirely of crystalline structures. Each NFT is a gateway to a shimmering world of geometric beauty.",
    imageUrl: "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=600&h=600&fit=crop",
    collectionUrl: "#crystalline-realms",
  },
  {
    title: "Quantum Glitch",
    description: "Experience art at the edge of reality. These pieces capture the aesthetic of digital corruption transformed into stunning visual masterpieces.",
    imageUrl: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&h=600&fit=crop",
    collectionUrl: "#quantum-glitch",
  },
  {
    title: "Luminous Spirits",
    description: "Enter a mystical world where light entities and spiritual beings manifest as breathtaking digital art with otherworldly luminescence.",
    imageUrl: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=600&h=600&fit=crop",
    collectionUrl: "#luminous-spirits",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-hero">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-nft-glow rounded-full blur-[128px] opacity-20 animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nft-glow-secondary rounded-full blur-[128px] opacity-20 animate-float" style={{ animationDelay: "1s" }} />
        </div>

        <div className="relative z-10 text-center px-4 mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-nft-glow via-nft-glow-secondary to-nft-glow-accent"
          >
            NFT Showcase
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
          >
            Discover extraordinary digital art collections in the metaverse
          </motion.p>
        </div>

        {/* NFT Marquee with Mirror Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative z-10 w-full"
        >
          <NFTMarquee />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-nft-glow rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-nft-glow rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Collections Section */}
      <section className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-nft-glow to-nft-glow-secondary">
            Featured Collections
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our curated selection of premium NFT collections
          </p>
        </motion.div>

        <div className="space-y-24">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.title}
              {...collection}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 text-center border-t border-glass-border">
        <p className="text-muted-foreground">
          © 2024 NFT Showcase. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;
