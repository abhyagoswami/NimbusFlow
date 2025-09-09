import { FloatingDock } from "@/components/ui/floating-dock";
import { useCreateGuest } from "@/hooks/useGuests";
import { ComingSoon } from "@/pages/GuestsPage/guest-table/components/ComingSoon";
import { DialogLayout } from "@/pages/GuestsPage/guest-table/components/DialogLayout";
import {
  InviteGuestForm,
  type GuestFormData,
} from "@/pages/GuestsPage/guest-table/components/InviteGuestForm";
import {
  IconUserPlus,
  IconFileImport,
  IconFileTypePdf,
  IconDownload,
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

  const closeDialog = () => {
    setActiveDialog(null);
    // Reset the mutation state when closing the dialog
    resetMutation();
  };

  const handleInviteGuest = (guestData: GuestFormData) => {
    // Handle guest invitation logic here
    console.log("Inviting guest:", guestData);
    createGuest(guestData, {
      onSuccess: (newGuest) => {
        console.log("Guest created successfully:", newGuest);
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

  const handleImportCSV = () => {
    console.log("Opening CSV import dialog");
    // Add CSV import logic here
  };

  const handleImportPDF = () => {
    console.log("Opening PDF import dialog");
    // Add PDF import logic here
  };

  const handleExportList = () => {
    console.log("Exporting guest list");
    // Add export logic here
  };

  const handleSendInvitations = () => {
    console.log("Opening bulk invitation sender");
    // Add bulk email logic here
  };

  const handleAnalytics = () => {
    console.log("Opening guest analytics");
    // Add analytics logic here
  };
  const popupData = {
    invite: { title: "Invite Guest", icon: IconUserPlus },
    "import-csv": { title: "Import CSV", icon: IconFileImport },
    "import-pdf": { title: "Import PDF", icon: IconFileTypePdf },
    export: { title: "Export List", icon: IconDownload },
    email: { title: "Send Invitations", icon: IconMail },
    analytics: { title: "Analytics", icon: IconChartBar },
  };

  const popups = Object.entries(popupData).map(
    ([key, { title, icon: Icon }]) => ({
      title,
      icon: (
        <Icon className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      onClick: () => setActiveDialog(key as DialogType),
    }),
  );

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
        title="Import CSV"
        description="Upload a CSV file to import multiple guests at once."
      >
        <ComingSoon
          message="CSV import functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleImportCSV}
        />
      </DialogLayout>

      {/* Import PDF Dialog */}
      <DialogLayout
        isOpen={activeDialog === "import-pdf"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Import PDF"
        description="Upload a PDF file to extract guest information."
      >
        <ComingSoon
          message="PDF import functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleImportPDF}
        />
      </DialogLayout>

      {/* Export List Dialog */}
      <DialogLayout
        isOpen={activeDialog === "export"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Export Guest List"
        description="Export your guest list in various formats."
      >
        <ComingSoon
          message="Export functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleExportList}
        />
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
      <DialogLayout
        isOpen={activeDialog === "analytics"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Guest Analytics"
        description="View detailed analytics about your guest list."
      >
        <ComingSoon
          message="CSV import functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleAnalytics}
        />
      </DialogLayout>

      {/* Import PDF Dialog */}
      <DialogLayout
        isOpen={activeDialog === "import-pdf"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Import PDF"
        description="Upload a PDF file to extract guest information."
      >
        <ComingSoon
          message="PDF import functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleImportPDF}
        />
      </DialogLayout>

      {/* Export List Dialog */}
      <DialogLayout
        isOpen={activeDialog === "export"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Export Guest List"
        description="Export your guest list in various formats."
      >
        <ComingSoon
          message="Export functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleExportList}
        />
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
      <DialogLayout
        isOpen={activeDialog === "analytics"}
        onOpenChange={(open) => !open && closeDialog()}
        title="Guest Analytics"
        description="View detailed analytics about your guest list."
      >
        <ComingSoon
          message="CSV import functionality coming soon..."
          closeDialog={closeDialog}
          handleFn={handleAnalytics}
        />
      </DialogLayout>
    </>
  );
};
