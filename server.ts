import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import Stripe from "stripe";
import Razorpay from "razorpay";
import crypto from "crypto";
import admin from "firebase-admin";
import nodemailer from "nodemailer";
import fs from "fs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Firebase Admin
admin.initializeApp({
  projectId: "ai-studio-applet-webapp-275a7",
});

const db = admin.firestore();

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

const razorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  ? new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })
  : null;

// Initialize Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendEmail(to: string, subject: string, html: string) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("Email service not configured. Skipping email.");
    return;
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"HireMachie AI" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error("Email sending failed:", error);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Email API routes
  app.post("/api/send-payment-options", async (req, res) => {
    const { email, name } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const pricingUrl = `${process.env.APP_URL || 'http://localhost:3000'}/pricing`;
    
    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; rounded: 10px;">
        <h2 style="color: #2563eb;">Upgrade Your Career with HireMachie AI</h2>
        <p>Hi ${name || 'there'},</p>
        <p>You requested information about our payment options. We offer flexible plans to help you land your dream job faster.</p>
        <div style="background: #f8fafc; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Our Plans:</h3>
          <ul style="padding-left: 20px;">
            <li><strong>Pro Plan:</strong> Unlimited analysis, AI bullet suggestions, and PDF exports.</li>
            <li><strong>Premium Plan:</strong> Everything in Pro plus Cover Letter Generator and 1-on-1 review.</li>
          </ul>
          <p>We support <strong>Stripe</strong> for global payments and <strong>Razorpay (UPI/GPay)</strong> for users in India.</p>
        </div>
        <a href="${pricingUrl}" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold;">View Pricing & Upgrade</a>
        <p style="margin-top: 20px; font-size: 12px; color: #64748b;">If you have any questions, just reply to this email.</p>
      </div>
    `;

    try {
      await sendEmail(email, "Your Payment Options - HireMachie AI", html);
      res.json({ status: "success", message: "Payment options email sent" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Stripe API routes
  app.post("/api/create-checkout-session", async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ error: "Stripe is not configured" });
    }

    const { priceId, userId, email } = req.body;

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: "subscription",
        success_url: `${process.env.APP_URL}/dashboard?payment=success&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.APP_URL}/pricing`,
        customer_email: email,
        metadata: {
          userId,
        },
      });

      res.json({ id: session.id });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/stripe/verify-session", async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ error: "Stripe is not configured" });
    }

    const { sessionId } = req.body;

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      
      if (session.payment_status === "paid") {
        const userId = session.metadata?.userId;
        const lineItems = await stripe.checkout.sessions.listLineItems(sessionId);
        const planName = lineItems.data[0]?.description?.split(' ')[0].toLowerCase() || "pro";

        if (userId) {
          const userDoc = await db.collection("users").doc(userId).get();
          const userData = userDoc.data();

          await db.collection("users").doc(userId).update({
            plan: planName,
            paymentMethod: "stripe",
            paymentStatus: "success",
            lastPaymentId: session.payment_intent as string,
            lastSessionId: sessionId,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });

          // Send confirmation email
          if (userData?.email) {
            await sendEmail(
              userData.email,
              "Payment Successful - HireMachie AI",
              `<p>Hi ${userData.displayName || 'there'},</p><p>Your payment was successful! You now have access to the <strong>${planName.toUpperCase()}</strong> plan.</p><p><a href="${process.env.APP_URL}/dashboard">Go to Dashboard</a></p>`
            );
          }
        }
        res.json({ status: "success", plan: planName });
      } else {
        res.status(400).json({ status: "failure" });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Razorpay API routes
  app.post("/api/razorpay/create-order", async (req, res) => {
    if (!razorpay) {
      return res.status(500).json({ error: "Razorpay is not configured" });
    }

    const { amount, currency, userId, plan } = req.body;

    try {
      const options = {
        amount: amount * 100, // amount in the smallest currency unit
        currency: currency || "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          userId,
          plan,
        },
      };

      const order = await razorpay.orders.create(options);
      res.json(order);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/razorpay/verify-payment", async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId, plan } = req.body;

    const secret = process.env.RAZORPAY_KEY_SECRET!;
    const hmac = crypto.createHmac("sha256", secret);
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const generated_signature = hmac.digest("hex");

    if (generated_signature === razorpay_signature) {
      try {
        const timestamp = admin.firestore.FieldValue.serverTimestamp();
        
        // Update user plan in Firestore
        await db.collection("users").doc(userId).update({
          plan: plan.toLowerCase(),
          paymentMethod: "razorpay_upi",
          paymentStatus: "success",
          lastPaymentId: razorpay_payment_id,
          lastOrderId: razorpay_order_id,
          updatedAt: timestamp,
        });

        // Store payment details in a separate collection
        await db.collection("payments").add({
          userId,
          plan: plan.toLowerCase(),
          paymentMethod: "razorpay_upi",
          status: "success",
          paymentId: razorpay_payment_id,
          orderId: razorpay_order_id,
          amount: plan === 'Pro' ? 199 : 499,
          currency: "INR",
          createdAt: timestamp,
        });

        // Send confirmation email
        const userDoc = await db.collection("users").doc(userId).get();
        const userData = userDoc.data();
        if (userData?.email) {
          await sendEmail(
            userData.email,
            "Payment Successful - HireMachie AI",
            `<p>Hi ${userData.displayName || 'there'},</p><p>Your payment via Razorpay was successful! You now have access to the <strong>${plan.toUpperCase()}</strong> plan.</p><p><a href="${process.env.APP_URL}/dashboard">Go to Dashboard</a></p>`
          );
        }

        res.json({ status: "success" });
      } catch (error: any) {
        console.error("Firestore update error:", error);
        res.status(500).json({ error: "Failed to update profile and record payment" });
      }
    } else {
      res.status(400).json({ status: "failure" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
