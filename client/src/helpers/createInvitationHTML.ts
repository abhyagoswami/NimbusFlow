type InvitationData = {
  guestName: string;
  eventTitle: string;
  invitationLink: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventDescription: string;
};

export const createInvitationHTML = (data: InvitationData): string => {
  const {
    guestName,
    eventTitle,
    invitationLink,
    eventDate,
    eventTime,
    eventLocation,
    eventDescription,
  } = data;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Event Invitation</title>
    <style>
        body {
            margin: 0;
            padding: 20px;
            background-color: #ffffff;
        }
        .header {
            border-bottom: 2px solid #e5e7eb;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 2rem;
            font-weight: 800;
            color: #000000;
            margin-bottom: 10px;
        }
        .subtitle {
            color: #6b7280;
            font-size: 1rem;
        }
        .content {
            margin-bottom: 30px;
        }
        .greeting {
            font-size: 1.25rem;
            font-weight: 700;
            color: #1f2937;
            margin-bottom: 20px;
        }
        .event-title {
            font-size: 1.5rem;
            font-weight: 800;
            color: #2563eb;
            margin: 15px 0;
        }
        .invitation-link {
            display: inline-block;
            background-color: aliceblue;
            color: black;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 6px;
            font-weight: 600;
            margin: 20px 0;
            border: none;
            cursor: pointer;
        }
        .invitation-link:hover {
            background-color: aliceblue;
            opacity: 0.8;
        }
        .link-fallback {
            margin-top: 20px;
            padding: 15px;
            background-color: #f9fafb;
            border-radius: 6px;
            border-left: 4px solid #000000;
        }
        .link-fallback p {
            margin: 0 0 10px 0;
            font-size: 1rem;
            color: #6b7280;
        }
        .link-text {
            word-break: break-all;
            text-decoration: none;
        }
        .footer {
            border-top: 1px solid #e5e7eb;
            padding-top: 20px;
            margin-top: 40px;
            color: #6b7280;
            font-size: 1rem;
        }
        .footer p {
            margin: 5px 0;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">NimbusFlow</div>
        <div class="subtitle">Event Management Platform</div>
    </div>

    <div class="content">
        <div class="greeting">Hello ${guestName},</div>
        
        <p>You have been invited to attend:</p>
        <div class="event-title">${eventTitle}</div>
        <p>The event will be held on ${eventDate} at ${eventTime}.</p>
        <p>The event will be held at ${eventLocation}.</p>
        <p> The event organisers gave a brief description of the event:</p>
        <p><em>${eventDescription}</em></p>
        
        <p>Congratulations! To confirm your attendance and provide your details, please click the button below:</p>
        
        <a href="${invitationLink}" class="invitation-link" target="_blank">Accept Invitation</a>
        
        <div class="link-fallback">
            <p>If the button above doesn't work, please try and paste the following link into your preferred browser:</p>
            <a href="${invitationLink}" class="link-text">${invitationLink}</a>
        </div>
        
        <p>We recommend you to complete your registration as soon as possible to help the event organisers with planning.</p>
        
        <p>If you have any questions or need assistance, please don't hesitate to contact the event organisers.</p>
        
        <p>We look forward to seeing you at the event!</p>
    </div>

    <div class="footer">
        <p>This invitation was sent via NimbusFlow Event Management Platform.</p>
        <p>If you received this email in error, please disregard this message.</p>
    </div>
</body>
</html>
  `.trim();
};
