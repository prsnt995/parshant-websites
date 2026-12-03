import { NextResponse } from "next/server";
import { saveContactSubmission } from "@/lib/firebase";
import { sendContactNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const resolvedName = (body.fullName || body.name || "").trim();
    const resolvedEmail = (body.email || "").trim();
    const resolvedCompany = (body.companyName || "").trim();
    const resolvedPhone = (body.phone || "").trim();
    const resolvedCountry = (body.country || "").trim();
    const resolvedCategory = (body.businessCategory || body.projectType || "Business Partnership").trim();
    const resolvedProductRequirements = (body.productRequirements || "").trim();
    const resolvedEstimatedQuantity = (body.estimatedQuantity || "").trim();
    const resolvedMessage = (body.message || body.description || "").trim();

    if (!resolvedName || !resolvedEmail || !resolvedMessage) {
      return NextResponse.json(
        {
          success: false,
          error: "Full name, business email, and message are required fields.",
        },
        { status: 400 }
      );
    }

    const submission = {
      name: resolvedName,
      companyName: resolvedCompany,
      email: resolvedEmail,
      phone: resolvedPhone,
      country: resolvedCountry,
      projectType: resolvedCategory,
      productRequirements: resolvedProductRequirements,
      estimatedQuantity: resolvedEstimatedQuantity,
      description: resolvedMessage,
    };

    // 1. Save to Firebase Firestore collection 'noeul connect'
    const firebaseResult = await saveContactSubmission(submission);

    // 2. Trigger email notification to owner
    const emailResult = await sendContactNotificationEmail(submission);

    if (!emailResult.sent) {
      console.warn("[Contact API Warning] Email notification could not be sent:", emailResult.error);
    }

    if (!firebaseResult.success) {
      if (firebaseResult.isDatabaseNotFound) {
        console.warn(
          "[Firestore Notice] Submission received, but Cloud Firestore database is not created yet in Firebase Console for project 'noeulenterprise'. Create it at https://console.cloud.google.com/datastore/setup?project=noeulenterprise"
        );
      } else if (firebaseResult.isPermissionDenied) {
        console.warn("[Firestore Notice] Submission received, but Firestore security rules locked write permission.");
      } else {
        console.warn("[Firestore Notice] Submission received, but saving to Firestore failed:", firebaseResult.error);
      }
    }

    return NextResponse.json({
      success: true,
      emailSent: emailResult.sent,
      message: emailResult.sent
        ? "Thank you! Your business inquiry has been submitted and sent to our team."
        : "Thank you! Your business inquiry has been received.",
      id: firebaseResult.id || "received",
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
