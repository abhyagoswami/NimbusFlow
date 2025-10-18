import { mailService } from "@/services/mail";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export const useMail = () => {
  return useMutation({
    mutationFn: mailService.sendMail,
    onSuccess: () => {
      toast.success("Email sent successfully");
    },
    onError: () => {
      toast.error("Failed to send email");
    },
  });
};
