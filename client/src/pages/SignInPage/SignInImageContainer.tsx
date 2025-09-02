import { ImagesSlider } from "@/components/ui/images-slider";
import { motion } from "motion/react";

type SignInImageContainerProps = {
  className?: string;
};

// ! TEMPORARY STOCK IMAGES BUT SUBJECT TO CHANGE WITH SCREENSHOTS OF TOOL
const perfectEventImages = [
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "/event1-pic.jpg",
  "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
];
export const SignInImageContainer = ({
  className,
}: SignInImageContainerProps) => (
  <div className={className}>
    <ImagesSlider className="h-full" images={perfectEventImages}>
      <motion.div
        initial={{
          opacity: 0,
          y: -60,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="z-50 flex flex-col justify-center items-center text-start"
      >
        <motion.div className="z-50 flex flex-col justify-center items-start px-8 max-w-md">
          <motion.h2 className="font-bold text-3xl md:text-5xl text-start bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 leading-tight mb-6">
            Stop Managing
            <span className="block text-red-400">Spreadsheets</span>
            <span className="block text-blue-400">Start Creating</span>
          </motion.h2>
          <motion.p className="text-neutral-300 text-lg leading-relaxed">
            From chaos to clarity in minutes. NimbusFlow transforms your event
            planning workflow into a seamless, professional experience.
          </motion.p>
        </motion.div>
      </motion.div>
    </ImagesSlider>
  </div>
);
