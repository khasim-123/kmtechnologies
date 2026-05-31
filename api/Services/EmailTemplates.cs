namespace KMTech.Api.Services;

public static class EmailTemplates
{
    /* ── Demo / Meeting / Quote Booked ── */
    public static string BookingConfirmation(string name, string type, string interest, string batch = "")
    {
        var typeLabel = type switch {
            "demo"    => "Free Demo Class",
            "meeting" => "Consultation Meeting",
            "quote"   => "Project Quote Request",
            _         => "Booking"
        };

        var batchLine = !string.IsNullOrWhiteSpace(batch)
            ? $"<div class='info-row'><span class='info-label'>Batch</span><span class='info-value'>{batch}</span></div>"
            : "";

        return $"""
            <h1>Your {typeLabel} is confirmed! 🎉</h1>
            <p>Hi <strong>{name}</strong>, thank you for reaching out to KM Technologies. We've received your request and will confirm your slot within <strong>2 hours</strong> via WhatsApp.</p>

            <div class='info-box'>
              <div class='info-row'><span class='info-label'>Type</span><span class='info-value'>{typeLabel}</span></div>
              <div class='info-row'><span class='info-label'>Interest</span><span class='info-value'>{interest}</span></div>
              {batchLine}
              <div class='info-row'><span class='info-label'>Trainer</span><span class='info-value'>Khasim Meeravali</span></div>
            </div>

            <p>While you wait, here's what to expect:</p>
            <ul style='padding-left:20px;font-size:14px;color:#475569;line-height:2;'>
              <li>WhatsApp confirmation within 2 hours</li>
              <li>Meeting link or batch details sent to your number</li>
              <li>Feel free to reply to this email with any questions</li>
            </ul>

            <a href='https://wa.me/919346819082?text=Hi, I just booked a {typeLabel} for {interest}' class='btn'>Chat on WhatsApp →</a>

            <hr class='divider'/>
            <p style='font-size:13px;color:#94A3B8;'>Questions? Reply to this email or WhatsApp us at +91 93468 19082. We respond within 1 hour.</p>
            """;
    }

    /* ── Admin notification: new booking ── */
    public static string AdminNewBooking(string name, string phone, string email, string type, string interest, string batch = "", string message = "")
    {
        var msgLine = !string.IsNullOrWhiteSpace(message)
            ? $"<div class='info-row'><span class='info-label'>Message</span><span class='info-value'>{message}</span></div>"
            : "";
        var batchLine = !string.IsNullOrWhiteSpace(batch)
            ? $"<div class='info-row'><span class='info-label'>Batch</span><span class='info-value'>{batch}</span></div>"
            : "";

        return $"""
            <h1>🔔 New {type} Booking</h1>
            <p>A new lead just came through the website. Follow up within 1 hour for best conversion rate.</p>

            <div class='info-box'>
              <div class='info-row'><span class='info-label'>Name</span><span class='info-value'><strong>{name}</strong></span></div>
              <div class='info-row'><span class='info-label'>Phone</span><span class='info-value'><a href='tel:{phone}'>{phone}</a></span></div>
              <div class='info-row'><span class='info-label'>Email</span><span class='info-value'><a href='mailto:{email}'>{email}</a></span></div>
              <div class='info-row'><span class='info-label'>Type</span><span class='info-value'>{type}</span></div>
              <div class='info-row'><span class='info-label'>Interest</span><span class='info-value'>{interest}</span></div>
              {batchLine}
              {msgLine}
            </div>

            <a href='https://wa.me/{phone.Replace("+","").Replace(" ","")}?text=Hi {name}, this is Khasim from KM Technologies. Thank you for your interest in {interest}! I wanted to personally confirm your {type} booking.' class='btn'>WhatsApp {name} Now →</a>
            """;
    }

    /* ── Lead magnet / email capture ── */
    public static string LeadMagnet(string name, string context)
    {
        var (title, desc, link) = context switch {
            "student" => ("Your Free Career Roadmap PDF is ready!", "The exact 6-month plan used by 500+ KM Technologies students to land their first IT job.", "#"),
            "college" => ("Your Placement Impact Report is ready!", "How 5 colleges improved placement rates by 20–35% in one academic year with KM Technologies.", "#"),
            "client"  => ("Your Free Project Checklist is ready!", "12 things every business should define before starting a software project.", "#"),
            _         => ("Your Free Resource Pack is ready!", "Course guide, placement stats and project portfolio PDF from KM Technologies.", "#"),
        };

        return $"""
            <h1>{title}</h1>
            <p>Hi <strong>{name}</strong>, thank you for your interest in KM Technologies!</p>
            <p>{desc}</p>

            <a href='{link}' class='btn'>Download Your Free PDF →</a>

            <hr class='divider'/>
            <p>While you're here — KM Technologies offers:</p>
            <ul style='padding-left:20px;font-size:14px;color:#475569;line-height:2;'>
              <li><strong>Technical Training</strong> — .NET, Python, Java, Go · Certificate included</li>
              <li><strong>College Workshops</strong> — CRT, placement drives, hackathons</li>
              <li><strong>Software Development</strong> — Web apps, mobile apps, enterprise systems</li>
            </ul>

            <a href='https://wa.me/919346819082?text=Hi, I just downloaded the resource from KM Technologies' class='btn' style='background:linear-gradient(135deg,#25D366,#1ebe5a);'>Book a Free Demo →</a>

            <p style='font-size:12px;color:#94A3B8;margin-top:20px;'>You signed up for this email because you requested a free resource from kmtechnologies.in.</p>
            """;
    }

    /* ── Student registration welcome ── */
    public static string WelcomeStudent(string name)
    {
        return $"""
            <h1>Welcome to KM Technologies, {name}! 🎓</h1>
            <p>Your student account has been created. You now have access to the KM Technologies Learning Portal.</p>

            <div class='info-box'>
              <p style='margin:0;font-size:14px;'><strong>What you can do now:</strong></p>
              <ul style='padding-left:20px;font-size:14px;color:#475569;line-height:2;margin:10px 0 0;'>
                <li>Browse and enrol in 24 courses across CSE, IT Skills, ECE and more</li>
                <li>Take mock aptitude and technical tests</li>
                <li>Build your resume with our AI-powered Resume Builder</li>
                <li>Earn certificates on course completion</li>
                <li>Get placement mentorship until you land your first job</li>
              </ul>
            </div>

            <a href='http://localhost:5173' class='btn'>Open Student Portal →</a>

            <hr class='divider'/>
            <p>Your trainer, <strong>Khasim Meeravali</strong>, is available on WhatsApp for any questions.</p>
            <a href='https://wa.me/919346819082?text=Hi Khasim, I just created my KM Technologies account!' class='btn' style='background:linear-gradient(135deg,#25D366,#1ebe5a);'>Message Your Trainer →</a>
            """;
    }

    /* ── Certificate issued ── */
    public static string CertificateIssued(string name, string courseName, string certNumber)
    {
        return $"""
            <h1>Congratulations, {name}! 🏆</h1>
            <p>You've successfully completed <strong>{courseName}</strong> at KM Technologies. Your certificate is ready.</p>

            <div class='info-box' style='text-align:center;'>
              <p style='font-size:12px;color:#94A3B8;margin:0 0 6px;letter-spacing:0.1em;text-transform:uppercase;'>Certificate Number</p>
              <p style='font-size:22px;font-weight:800;color:#1A3C6E;margin:0;font-family:monospace;'>{certNumber}</p>
              <p style='font-size:12px;color:#94A3B8;margin:8px 0 0;'>{courseName}</p>
            </div>

            <p>This certificate is issued on official KM Technologies letterhead and is recognised by IT companies across Hyderabad. Add it to your LinkedIn profile and resume.</p>

            <a href='http://localhost:5173' class='btn'>Download Your Certificate →</a>

            <hr class='divider'/>
            <p>🎁 <strong>Earn ₹500</strong> for every friend you refer to KM Technologies. Share your referral link from the Student Portal.</p>
            <p style='font-size:13px;color:#94A3B8;'>What's next? <a href='https://wa.me/919346819082' style='color:#1A3C6E;'>Chat with us</a> for job referrals and placement support.</p>
            """;
    }

    /* ── Contact form received ── */
    public static string ContactFormReceived(string name, string phone, string email, string type, string message)
    {
        return $"""
            <h1>🔔 New Contact Form Submission</h1>
            <div class='info-box'>
              <div class='info-row'><span class='info-label'>Name</span><span class='info-value'><strong>{name}</strong></span></div>
              <div class='info-row'><span class='info-label'>Phone</span><span class='info-value'><a href='tel:{phone}'>{phone}</a></span></div>
              <div class='info-row'><span class='info-label'>Email</span><span class='info-value'><a href='mailto:{email}'>{email}</a></span></div>
              <div class='info-row'><span class='info-label'>Type</span><span class='info-value'>{type}</span></div>
              <div class='info-row'><span class='info-label'>Message</span><span class='info-value'>{message}</span></div>
            </div>
            <a href='https://wa.me/{phone.Replace("+","").Replace(" ","")}?text=Hi {name}' class='btn'>Reply on WhatsApp →</a>
            """;
    }
}
