import { FloatingDock } from "@/components/ui/floating-dock";
import { config } from "@/config";
import { createInvitationHTML } from "@/helpers/createInvitationHTML";
import { useCreateGuest } from "@/hooks/useGuests";
import { useMail } from "@/hooks/useMail";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext/useProjectContext";
import { ComingSoon } from "@/pages/GuestsPage/guest-table/components/ComingSoon";
import { DialogLayout } from "@/pages/GuestsPage/guest-table/components/DialogLayout";
import {
  InviteGuestForm,
  type GuestFormData,
} from "@/pages/GuestsPage/guest-table/components/InviteGuestForm";
import { CsvImportPopup } from "@/pages/GuestsPage/guest-table/components/CsvImportPopup";
import { PdfExportPopup } from "@/pages/GuestsPage/guest-table/components/PdfExportPopup";
import { AnalyticsDialogue } from "@/pages/GuestsPage/modals/analytics/AnalyticsDialogue";
import {
  IconUserPlus,
  IconFileImport,
  IconFileTypePdf,
  IconMail,
  IconChartBar,
} from "@tabler/icons-react";
import React from "react";

type DialogType =
  | "invite"
  | "import-csv"
  | "import-pdf"
  | "export"
  | "email"
  | "analytics"
  | null;

export const GuestControls = () => {
  const [activeDialog, setActiveDialog] = React.useState<DialogType>(null);
  const {
    mutate: createGuest,
    error: createGuestError,
    isError,
    reset: resetMutation,
  } = useCreateGuest();

  const { mutate: sendMail } = useMail();
  const { selectedProject } = useProjectContext();

  const closeDialog = () => {
    setActiveDialog(null);
    // Reset the mutation state when closing the dialog
    resetMutation();
  };

  const handleInviteGuest = (guestData: GuestFormData) => {
    // Handle guest invitation logic here
    console.log("Inviting guest:", guestData);
    createGuest(guestData, {
      onSuccess: async (newGuest) => {
        console.log("Guest created successfully:", newGuest);

        const invitationLink = `${config.clientBaseUrl}/invite/${selectedProject?.id}/${newGuest.id}`;
        const html = createInvitationHTML({
          guestName: newGuest.name,
          eventTitle: selectedProject?.title ?? "Event",
          invitationLink,
          eventDate: new Date(
            selectedProject?.starts_at ?? Date.now(),
          ).toLocaleDateString(),
          eventTime: new Date(
            selectedProject?.starts_at ?? Date.now(),
          ).toLocaleTimeString(),
          eventLocation: selectedProject?.venue_name ?? "Event Location",
          eventDescription: selectedProject?.description ?? "Event Description",
        });

        await sendMail({
          to: newGuest.email,
          subject: `You have been invited to the ${selectedProject?.title} event`,
          html,
        });
        // Close dialog only on success
        closeDialog();
      },
    });
  };

  // Log errors when they occur
  React.useEffect(() => {
    if (isError && createGuestError) {
      console.error("Create guest error detected:", createGuestError);
    }
  }, [isError, createGuestError]);

  const handleSendInvitations = () => {
    console.log("Opening bulk invitation sender");
    // Add bulk email logic here
  };

  const popupItems = [
    { key: "invite", title: "Invite Guest", icon: IconUserPlus },
    { key: "import-csv", title: "Import CSV", icon: IconFileImport },
    { key: "export", title: "Export PDF", icon: IconFileTypePdf },
    { key: "email", title: "Send Invitations", icon: IconMail },
    { key: "analytics", title: "Analytics", icon: IconChartBar },
  ] as const;

  const popups = popupItems.map(({ key, title, icon: IconComponent }) => ({
    title,
    icon: (
      <IconComponent className="h-full w-full text-neutral-500 dark:text-neutral-300" />
    ),
    onClick: () => setActiveDialog(key),
  }));

  return (
    <>
      <div className="flex items-center justify-center w-full mb-0">
        <FloatingDock mobileClassName="translate-y-20" items={popups} />
      </div>

      {/* Invite Guest Dialog */}
      <DialogLayout
        isOpen={activeDialog === "invite"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Invite New Guest"
        description="Add a new guest to your event. Fill in their details below."
      >
        <InviteGuestForm onClose={closeDialog} onSubmit={handleInviteGuest} />
      </DialogLayout>

      {/* Import CSV Dialog */}
      <DialogLayout
        isOpen={activeDialog === "import-csv"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Import Guests"
        description="Download the template, add your guests, then upload the completed file."
      >
        <CsvImportPopup onSuccess={closeDialog} onClose={closeDialog} />
      </DialogLayout>

      {/* Export List Dialog */}
      <DialogLayout
        isOpen={activeDialog === "export"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Export Guest List"
        description="Export your guest list in PDF format."
      >
        <PdfExportPopup onSuccess={closeDialog} onClose={closeDialog} />
      </DialogLayout>

      {/* Send Invitations Dialog */}
      <DialogLayout
        isOpen={activeDialog === "email"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Send Invitations"
        description="Send bulk invitations to all guests."
      >
        <ComingSoon
          message="Bulk invitation functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleSendInvitations}
        />
      </DialogLayout>

      {/* Analytics Dialog */}
      <AnalyticsDialogue
        isOpen={activeDialog === "analytics"}
        onOpenChange={(open) => !open && closeDialog()}
      />
    </>
  );
};
