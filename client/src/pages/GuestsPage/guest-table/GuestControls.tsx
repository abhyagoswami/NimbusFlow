import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconUserPlus,
  IconFileImport,
  IconFileTypePdf,
  IconDownload,
  IconMail,
  IconChartBar,
} from "@tabler/icons-react";

export const GuestControls = () => {
  const links = [
    {
      title: "Invite Guest",
      icon: (
        <IconUserPlus className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => console.log("Opening invite guest form"),
    },
    {
      title: "Import CSV",
      icon: (
        <IconFileImport className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => console.log("Opening CSV import dialog"),
    },
    {
      title: "Import PDF",
      icon: (
        <IconFileTypePdf className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => console.log("Opening PDF import dialog"),
    },
    {
      title: "Export List",
      icon: (
        <IconDownload className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => console.log("Exporting guest list"),
    },
    {
      title: "Send Invitations",
      icon: (
        <IconMail className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => console.log("Opening bulk invitation sender"),
    },
    {
      title: "Analytics",
      icon: (
        <IconChartBar className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => console.log("Opening guest analytics"),
    },
  ];

  // TODO: might need to hide floating dock on mobile or make it responsive
  // without animations
  return (
    <div className="flex items-center justify-center w-full mb-0">
      <FloatingDock
        mobileClassName="translate-y-20" // only for demo, remove for production
        items={links}
      />
    </div>
  );
};
