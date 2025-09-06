import { IPhone, MacBook } from "@/components/ui/device-mockups";
import { FeatureContent } from "@/pages/HomePage/FeaturesContent";
import { IntroContent } from "@/pages/HomePage/IntroContent";
import { ParticlesComponent } from "@/pages/HomePage/ParticlesComponent";
import { NimbusFlowBadge } from "@/pages/HomePage/components/NimbusFlowBadge";

export const HomePage = () => {
  return (
    <div className="relative min-h-screen">
      {/* Particles Background - stays behind everything */}
      <ParticlesComponent className="inset-0 -z-10" />

      {/* Content - appears above particles */}
      <div className="relative z-10 space-y-6 p-6">
        <div className="flex justify-center md:justify-start md:w-[90%] lg:w-[85%] mx-auto">
          <NimbusFlowBadge />
        </div>
        <IntroContent className="flex flex-col md:flex-row md:w-[90%] lg:w-[85%] mx-auto" />
        <FeatureContent className="mt-12" />
        <div
          className="mt-16 flex flex-col md:flex-row gap-8 justify-center items-start relative perspective-1000 transform-gpu transition-transform duration-500 w-[90%]"
          style={{
            transform: "perspective(850px) rotateY(-15deg) rotateX(5deg)",
          }}
        >
          <MacBook className="transform-gpu transition-transform duration-500 hover:scale-105 w-[80%]">
            <img src="/tool-demo1.png" alt="" className="h-full" />
          </MacBook>
          <IPhone className="w-[20%] duration-500 hover:scale-105 md:-ml-8">
            <img src="/tool-demo2.png" alt="" className="h-full" />
          </IPhone>
        </div>
      </div>
    </div>
  );
};
