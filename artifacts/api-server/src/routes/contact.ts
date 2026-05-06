import { Router, type IRouter } from "express";
import { SubmitContactBody } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { name, email, phone, subject, message } = parsed.data;

  req.log.info({ name, email, subject }, "Contact form submission received");

  let autoReply = "";
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 500,
      messages: [
        {
          role: "system",
          content: `You are the automated email assistant for Mikco Corporate Services Ltd, a professional services firm in Warri, Delta State, Nigeria. 
They offer: Procurement of Tax Clearance Certificates, Incorporation of Limited Liability Companies, Taxation services, and Auditing.
Write a warm, professional auto-reply email response for a new enquiry. Keep it under 150 words. 
Address the client by name, acknowledge their enquiry, mention relevant services if possible, and let them know a team member will contact them within 24 hours.
Do not use emojis. Sign off as "Mikco Corporate Services Team".`,
        },
        {
          role: "user",
          content: `Client Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ""}
${subject ? `Subject: ${subject}` : ""}
Message: ${message}`,
        },
      ],
    });
    autoReply = completion.choices[0]?.message?.content ?? "";
  } catch (err) {
    req.log.warn({ err }, "Failed to generate auto-reply");
    autoReply = `Dear ${name}, thank you for reaching out to Mikco Corporate Services Ltd. We have received your enquiry and a member of our team will get back to you within 24 hours. Best regards, Mikco Corporate Services Team.`;
  }

  res.json({
    success: true,
    message: "Your enquiry has been received. We will contact you shortly.",
    autoReply,
  });
});

export default router;
