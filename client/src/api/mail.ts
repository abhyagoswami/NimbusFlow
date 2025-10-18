import { apiClient } from "@/lib/api-client";
import type { MailInfo } from "@/types/MailInfo";

export const mailApi = {
  sendMail: async (mailInfo: MailInfo): Promise<void> => {
    return apiClient.post<void>("/send-email", mailInfo);
  },
};
