import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  // 1. Check that the user is logged in
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // 2. Get the image and validate it
    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File)) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }
    if (!ALLOWED.includes(image.type) || image.size > MAX_SIZE) {
      return NextResponse.json({ error: "Invalid image" }, { status: 400 });
    }

    // 3. Upload to ImgBB
    const uploadData = new FormData();
    uploadData.append("image", image);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
      { method: "POST", body: uploadData },
    );
    const data = await res.json();

    if (!res.ok || !data?.data?.url) {
      console.error("ImgBB error:", data);
      return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
    }

    return NextResponse.json({ imageUrl: data.data.url });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}