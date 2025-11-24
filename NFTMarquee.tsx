import { motion } from "framer-motion";

const nftImages = [
  "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=400&fit=crop",
];

export const NFTMarquee = () => {
  const duplicatedImages = [...nftImages, ...nftImages];

  return (
    <div className="relative overflow-hidden py-12">
      {/* Main Marquee */}
      <div className="flex animate-marquee space-x-8">
        {duplicatedImages.map((img, idx) => (
          <motion.div
            key={idx}
            className="relative flex-shrink-0 w-64 h-64 rounded-2xl overflow-hidden shadow-glow-lg"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src={img}
              alt={`NFT ${idx + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>

      {/* Mirrored Floor Effect */}
      <div className="relative mt-4 overflow-hidden opacity-30">
        <div className="flex animate-marquee space-x-8" style={{ animationDirection: "reverse" }}>
          {duplicatedImages.map((img, idx) => (
            <div
              key={`mirror-${idx}`}
              className="relative flex-shrink-0 w-64 h-64 rounded-2xl overflow-hidden"
              style={{
                transform: "scaleY(-1)",
                maskImage: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.3) 50%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.3) 50%, transparent)",
              }}
            >
              <img
                src={img}
                alt={`NFT Mirror ${idx + 1}`}
                className="w-full h-full object-cover blur-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
