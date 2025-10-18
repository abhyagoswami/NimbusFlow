import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useGuests, useUpdateGuest } from "@/hooks/useGuests";
import { useProject } from "@/hooks/useProjects";
import type { Guest } from "@/types/Guest";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EventErrorFallback } from "@/components/EventErrorFallback";
import { Toaster } from "@/components/ui/sonner";
import Typography from "@/components/ui/typography";
import { toast } from "sonner";

import { InviteHeader } from "./InviteHeader";
import { ResponseButtons } from "./ResponseButtons";
import { ResponseStatus } from "./ResponseStatus";
import { SubmissionNotice } from "./SubmissionNotice";
import { InviteDetailsForm } from "./components/InviteDetailsForm";
import { useMail } from "@/hooks/useMail";

export const InviteFormPage = () => {
  const [response, setResponse] = useState<"accepted" | "declined" | null>(
    null,
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dietary: [] as string[],
    disability: [] as string[],
    notes: "",
    additionalGuests: [] as {
      name: string;
      dietary: string[];
      disability: string[];
      tags: string[];
    }[],
  });

  const { guestId, projectId } = useParams<{
    guestId: string;
    projectId: string;
  }>();

  const {
    data: guests,
    isLoading: isLoadingGuests,
    error: guestsError,
    refetch: refetchGuests,
  } = useGuests();

  const {
    data: project,
    isLoading: isLoadingProject,
    error: projectError,
    refetch: refetchProject,
  } = useProject(projectId!);

  // Find the specific guest from the guests list
  const guest = guests?.find((g: Guest) => g.id === guestId);
  const guestError = guestsError;
  const isLoadingGuest = isLoadingGuests;

  const updateGuestMutation = useUpdateGuest();

  const { mutate: sendMail } = useMail();

  // Init data when guest data is loaded
  useEffect(() => {
    if (guest) {
      setFormData((prev) => ({
        ...prev,
        name: guest.name || "",
        email: guest.email || "",
        dietary: guest.dietary || [],
        disability: guest.disability || [],
        notes: guest.notes || "",
      }));
    }
  }, [guest]);

  // Submit handler for RSVP
  const handleSubmit = async () => {
    if (!guest?.id) {
      toast.error("Guest information not found. Please try again.");
      return;
    }

    try {
      // main guest + people they bring
      const calculatedGuestCount = 1 + formData.additionalGuests.length;

      await updateGuestMutation.mutateAsync({
        id: guest.id,
        data: {
          name: formData.name,
          email: formData.email,
          guest_count: calculatedGuestCount,
          dietary: formData.dietary,
          disability: formData.disability,
          notes: formData.notes || null,
          status: response === "accepted" ? "accepted" : "declined",
        },
      });

      setIsSubmitted(true);
      toast.success(
        "RSVP submitted successfully! Thank you for your response. Your claim code should be sent to your email shortly.",
      );

      sendMail({
        to: formData.email,
        subject: `Your claim code for the event ${project?.title}`,
        text: `Hi, ${formData.name}. Thanks for accepting our invitation to the event ${project?.title}. Your claim code for the event is "${guest.claim_code}". Please use this code to check-in at the event.`,
      });
    } catch (error) {
      console.error("Failed to submit RSVP:", error);
      toast.error("Failed to submit RSVP. Please try again.");
    }
  };

  const handleResponseChange = (newResponse: "accepted" | "declined") => {
    setResponse(newResponse);
  };

  // Submitted state
  if (isSubmitted) {
    return (
      <>
        <SubmissionNotice />
        <Toaster />
      </>
    );
  }

  // Loading state
  if (isLoadingGuest || isLoadingProject) {
    return (
      <div className="min-h-screen bg-background">
        <main className="flex-1">
          <div className="px-2 sm:px-4 lg:px-6 container mx-auto py-6 relative">
            <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
              <Card className="w-full max-w-md">
                <CardContent className="p-6">
                  <div className="text-center">
                    <Typography.P>Loading invitation...</Typography.P>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Toaster />
      </div>
    );
  }

  // Error state
  if (guestError || projectError) {
    return (
      <div className="min-h-screen bg-background">
        <main className="flex-1">
          <div className="px-2 sm:px-4 lg:px-6 container mx-auto py-6 relative">
            <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
              <Card className="w-full max-w-md">
                <CardContent className="p-6">
                  <EventErrorFallback
                    error={
                      guestError?.message ||
                      projectError?.message ||
                      "Unknown error"
                    }
                    onRetry={() => {
                      if (guestError) refetchGuests();
                      if (projectError) refetchProject();
                    }}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Toaster />
      </div>
    );
  }

  // Success state
  return (
    <div className="min-h-screen bg-background">
      <main className="flex-1">
        <div className="px-2 sm:px-4 lg:px-6 container mx-auto py-6 relative">
          <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
            <Card className="w-full max-w-lg">
              {guest && project && (
                <InviteHeader guest={guest} project={project} />
              )}

              <CardContent className="text-center space-y-6">
                <ResponseButtons
                  response={response}
                  onResponseChange={handleResponseChange}
                  isLoading={updateGuestMutation.isPending}
                />

                {response === "accepted" && (
                  <div className="space-y-6">
                    {project && (
                      <ResponseStatus response="accepted" project={project} />
                    )}
                    <InviteDetailsForm
                      formData={formData}
                      setFormData={setFormData}
                      onSubmit={handleSubmit}
                      isLoading={updateGuestMutation.isPending}
                    />
                  </div>
                )}

                {response === "declined" && project && (
                  <div className="space-y-6">
                    <ResponseStatus response="declined" project={project} />
                    <Button
                      onClick={handleSubmit}
                      className="w-full"
                      size="lg"
                      disabled={updateGuestMutation.isPending}
                    >
                      {updateGuestMutation.isPending
                        ? "Submitting..."
                        : "Submit RSVP"}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
};
