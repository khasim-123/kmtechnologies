using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using MimeKit.Text;

namespace KMTech.Api.Services;

public interface IEmailService
{
    Task SendAsync(string toEmail, string toName, string subject, string htmlBody);
    Task NotifyAdminAsync(string subject, string htmlBody);
}

public class EmailService(IConfiguration config, ILogger<EmailService> logger) : IEmailService
{
    public async Task SendAsync(string toEmail, string toName, string subject, string htmlBody)
    {
        try
        {
            var message = new MimeMessage();
            message.From.Add(new MailboxAddress(
                config["Email:FromName"] ?? "KM Technologies",
                config["Email:From"] ?? ""
            ));
            message.To.Add(new MailboxAddress(toName, toEmail));
            message.Subject = subject;
            message.Body    = new TextPart(TextFormat.Html) { Text = WrapInLayout(htmlBody) };

            using var client = new SmtpClient();
            await client.ConnectAsync(
                config["Email:Host"] ?? "smtp.office365.com",
                int.Parse(config["Email:Port"] ?? "587"),
                SecureSocketOptions.StartTls
            );
            await client.AuthenticateAsync(
                config["Email:From"] ?? "",
                config["Email:Password"] ?? ""
            );
            await client.SendAsync(message);
            await client.DisconnectAsync(true);

            logger.LogInformation("Email sent to {email} — {subject}", toEmail, subject);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to send email to {email}", toEmail);
        }
    }

    public async Task NotifyAdminAsync(string subject, string htmlBody)
    {
        var notifyTo = config["Email:NotifyTo"] ?? config["Email:From"] ?? "";
        if (!string.IsNullOrWhiteSpace(notifyTo))
            await SendAsync(notifyTo, "KM Admin", subject, htmlBody);
    }

    private static string WrapInLayout(string content) => $"""
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8"/>
          <meta name="viewport" content="width=device-width,initial-scale=1"/>
          <style>
            body {{ font-family: 'Segoe UI', Arial, sans-serif; background: #F8FAFC; margin: 0; padding: 0; color: #1A1A2E; }}
            .container {{ max-width: 600px; margin: 32px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.07); }}
            .header {{ background: linear-gradient(135deg, #0A1628 0%, #1A3C6E 100%); padding: 28px 32px; }}
            .header-logo {{ font-size: 22px; font-weight: 800; color: #fff; letter-spacing: -0.3px; }}
            .header-tag {{ font-size: 11px; color: rgba(249,115,22,0.9); font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px; }}
            .body {{ padding: 32px; }}
            .footer {{ background: #F1F5F9; padding: 20px 32px; text-align: center; font-size: 12px; color: #94A3B8; border-top: 1px solid #E2E8F0; }}
            .footer a {{ color: #1A3C6E; text-decoration: none; }}
            h1 {{ font-size: 24px; font-weight: 800; color: #1A3C6E; margin: 0 0 12px; line-height: 1.2; }}
            p {{ font-size: 14px; line-height: 1.75; color: #475569; margin: 0 0 14px; }}
            .btn {{ display: inline-block; background: linear-gradient(135deg,#F97316,#EA580C); color: #fff !important; font-size: 14px; font-weight: 700; padding: 12px 24px; border-radius: 10px; text-decoration: none; margin: 16px 0; }}
            .info-box {{ background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin: 16px 0; }}
            .info-row {{ display: flex; gap: 8px; font-size: 13px; margin-bottom: 6px; }}
            .info-label {{ color: #94A3B8; font-weight: 600; min-width: 100px; }}
            .info-value {{ color: #1A1A2E; font-weight: 600; }}
            .badge {{ display: inline-block; background: #F0FDF4; color: #166534; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }}
            .divider {{ border: none; border-top: 1px solid #E2E8F0; margin: 24px 0; }}
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="header-logo">KM Technologies</div>
              <div class="header-tag">Build · Train · Deliver</div>
            </div>
            <div class="body">{content}</div>
            <div class="footer">
              KM Technologies · Hyderabad, Telangana<br/>
              <a href="tel:+917815855787">+91 78158 55787</a> ·
              <a href="mailto:kmtechnologies.business@outlook.com">kmtechnologies.business@outlook.com</a><br/><br/>
              You received this email because you interacted with KM Technologies website.
            </div>
          </div>
        </body>
        </html>
        """;
}
