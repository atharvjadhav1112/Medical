import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get("image");

    if (!imageFile || !(imageFile instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      );
    }

    // Get backend URL from environment variable
    const backendUrl = process.env.BACKEND_API_URL;
    if (!backendUrl) {
      console.error("[v0] BACKEND_API_URL environment variable not set");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Create form data to send to backend
    const backendFormData = new FormData();
    backendFormData.append("image", imageFile);

    console.log("[v0] Sending request to backend:", backendUrl);

    // Forward request to FastAPI backend
    const backendResponse = await fetch(`${backendUrl}/analyze`, {
      method: "POST",
      body: backendFormData,
      // Don't set Content-Type header - let fetch handle it with FormData
    });

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      console.error(
        `[v0] Backend error: ${backendResponse.status} - ${errorText}`
      );
      return NextResponse.json(
        {
          error: `Backend returned ${backendResponse.status}: ${errorText}`,
        },
        { status: backendResponse.status }
      );
    }

    const analysisResult = await backendResponse.json();
    console.log("[v0] Analysis completed successfully");

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error("[v0] API error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json(
      { error: `Server error: ${errorMessage}` },
      { status: 500 }
    );
  }
}
