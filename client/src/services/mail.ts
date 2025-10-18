// even if they use static data, we still want to try and send the email anyway
import { mailApi } from "@/api/mail";
import type { MailInfo } from "@/types/MailInfo";

export const mailService = {
  sendMail: async (mailInfo: MailInfo): Promise<void> => {
    return mailApi.sendMail(mailInfo);
  },
};
