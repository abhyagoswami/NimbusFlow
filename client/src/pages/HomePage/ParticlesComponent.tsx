import { useCallback, useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import type {
  Container,
  IOptions,
  RecursivePartial,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import particlesConfig from "./data/particlesConfig.json";
import particlesConfigLight from "./data/particlesConfigLight.json";
import { useTheme } from "@/components/theme-provider";

interface ParticlesComponentProps {
  className?: string;
}

export const ParticlesComponent = ({ className }: ParticlesComponentProps) => {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();

  // Determine if we should use dark theme
  const isDarkMode =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  // this should be run only once per application lifetime
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = useCallback(async (_container?: Container) => {}, []);

  // Select config based on theme
  const getParticlesConfig = (): RecursivePartial<IOptions> => {
    return isDarkMode
      ? (particlesConfig as RecursivePartial<IOptions>)
      : (particlesConfigLight as RecursivePartial<IOptions>);
  };

  if (!init) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      className={className}
      particlesLoaded={particlesLoaded}
      options={getParticlesConfig()}
    />
  );
};
