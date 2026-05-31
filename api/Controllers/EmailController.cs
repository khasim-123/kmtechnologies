using Microsoft.AspNetCore.Mvc;
using KMTech.Api.Services;

namespace KMTech.Api.Controllers;

[ApiController]
[Route("api/email")]
public class EmailController(IEmailService email) : ControllerBase
{
    /* ── Called when visitor books demo / meeting / quote ── */
    [HttpPost("booking")]
    public async Task<IActionResult> Booking([FromBody] BookingEmailRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Name))
            return BadRequest(new { message = "Name and email are required." });

        var subject = req.Type switch {
            "demo"    => $"✅ Your Free Demo Class is confirmed — {req.Interest}",
            "meeting" => $"✅ Your Consultation Meeting is confirmed",
            "quote"   => $"✅ We received your project quote request",
            _         => $"✅ Booking confirmed — KM Technologies"
        };

        // Send confirmation to visitor
        await email.SendAsync(
            req.Email, req.Name, subject,
            EmailTemplates.BookingConfirmation(req.Name, req.Type, req.Interest, req.Batch ?? "")
        );

        // Notify admin
        await email.NotifyAdminAsync(
            $"🔔 New {req.Type} booking: {req.Name} — {req.Interest}",
            EmailTemplates.AdminNewBooking(req.Name, req.Phone ?? "", req.Email, req.Type, req.Interest, req.Batch ?? "", req.Message ?? "")
        );

        return Ok(new { sent = true });
    }

    /* ── Called when visitor submits email capture form ── */
    [HttpPost("lead-magnet")]
    public async Task<IActionResult> LeadMagnet([FromBody] LeadMagnetRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Name))
            return BadRequest(new { message = "Name and email required." });

        // Send lead magnet to visitor
        await email.SendAsync(
            req.Email, req.Name,
            "📥 Your free resource from KM Technologies is here",
            EmailTemplates.LeadMagnet(req.Name, req.Context ?? "general")
        );

        // Notify admin of new lead
        await email.NotifyAdminAsync(
            $"📧 New email lead: {req.Name} ({req.Context})",
            $"<h1>New Email Lead</h1><div class='info-box'><div class='info-row'><span class='info-label'>Name</span><span class='info-value'>{req.Name}</span></div><div class='info-row'><span class='info-label'>Email</span><span class='info-value'><a href='mailto:{req.Email}'>{req.Email}</a></span></div><div class='info-row'><span class='info-label'>Context</span><span class='info-value'>{req.Context}</span></div></div>"
        );

        return Ok(new { sent = true });
    }

    /* ── Called when visitor submits the contact form ── */
    [HttpPost("contact")]
    public async Task<IActionResult> Contact([FromBody] ContactEmailRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Email) && string.IsNullOrWhiteSpace(req.Phone))
            return BadRequest(new { message = "Email or phone required." });

        // Notify admin
        await email.NotifyAdminAsync(
            $"📬 Contact form: {req.Name} ({req.Type})",
            EmailTemplates.ContactFormReceived(req.Name, req.Phone ?? "", req.Email ?? "", req.Type ?? "", req.Message ?? "")
        );

        // Send acknowledgement to visitor if email provided
        if (!string.IsNullOrWhiteSpace(req.Email))
        {
            await email.SendAsync(
                req.Email, req.Name,
                "We received your message — KM Technologies will reply within 24 hours",
                $"""
                <h1>Thank you, {req.Name}!</h1>
                <p>We've received your message and will reply within <strong>24 hours</strong>. For urgent queries, WhatsApp us directly at +91 93468 19082.</p>
                <a href='https://wa.me/919346819082?text=Hi, I just submitted a contact form' class='btn'>Chat on WhatsApp →</a>
                """
            );
        }

        return Ok(new { sent = true });
    }

    /* ── Send certificate notification ── */
    [HttpPost("certificate")]
    public async Task<IActionResult> Certificate([FromBody] CertificateEmailRequest req)
    {
        await email.SendAsync(
            req.Email, req.Name,
            $"🏆 Your {req.CourseName} certificate is ready — {req.CertNumber}",
            EmailTemplates.CertificateIssued(req.Name, req.CourseName, req.CertNumber)
        );
        return Ok(new { sent = true });
    }

    /* ── Test endpoint — sends a test email to admin ── */
    [HttpPost("test")]
    public async Task<IActionResult> Test()
    {
        await email.NotifyAdminAsync(
            "✅ Email system is working — KM Technologies",
            "<h1>Email Test Successful</h1><p>Your email configuration is correctly set up. All booking confirmations, lead magnet emails and notifications will be delivered.</p>"
        );
        return Ok(new { sent = true, message = "Test email sent to admin." });
    }
}

public record BookingEmailRequest(string Name, string Email, string Type, string Interest, string? Phone, string? Batch, string? Message);
public record LeadMagnetRequest(string Name, string Email, string? Context);
public record ContactEmailRequest(string Name, string? Email, string? Phone, string? Type, string? Message);
public record CertificateEmailRequest(string Name, string Email, string CourseName, string CertNumber);
