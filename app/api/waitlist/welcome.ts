const HTML = `<!doctype html><html><body style="margin:0;padding:0;background:#F4F1EA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F1EA;padding:32px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:18px;overflow:hidden;">
<tr><td style="background:#0D1A33;padding:26px 32px;"><span style="font-size:22px;font-weight:700;letter-spacing:0.5px;color:#E0A93B;">Zellij</span></td></tr>
<tr><td style="padding:32px;">
<h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#0D1A33;">You're on the list</h1>
<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#3B4660;">Thanks for joining the Zellij waitlist. Zellij connects your UK bank accounts and answers questions from your own spending, bills and budgets.</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.6;color:#3B4660;">We'll send you one email, the day it lands on the App Store.</p>
<a href="https://www.zellij.io" style="display:inline-block;background:#0D1A33;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:14px 26px;border-radius:12px;">See what's coming</a>
<p style="margin:26px 0 0;font-size:13px;line-height:1.6;color:#7A8399;">Didn't sign up? Ignore this email. To be removed from the list, reply and we'll delete your email.</p>
</td></tr>
<tr><td style="padding:18px 32px;border-top:1px solid #EEF0F4;font-size:12px;color:#9AA1B2;">Zellij · <a href="https://www.zellij.io" style="color:#9AA1B2;">zellij.io</a></td></tr>
</table></td></tr></table></body></html>`;

const TEXT = `You're on the Zellij waitlist.

Zellij connects your UK bank accounts and answers questions from your own spending, bills and budgets. We'll send you one email, the day it lands on the App Store.

https://www.zellij.io

Didn't sign up? Ignore this email. To be removed, reply and we'll delete your email.`;

/** Sends the welcome email. Does nothing if RESEND_API_KEY isn't set. Never throws. */
export async function sendWelcome(email: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `waitlist-${email}`,
      },
      body: JSON.stringify({
        from: "Zellij <hello@zellij.io>",
        to: [email],
        reply_to: "karimbakkali15@gmail.com",
        subject: "You're on the Zellij waitlist",
        html: HTML,
        text: TEXT,
      }),
    });
  } catch {
    // The sign-up is already saved; a failed welcome email shouldn't fail it.
  }
}
