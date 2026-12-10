import { promises as fs } from "fs";
import path from "path";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return Response.json({ error: "No image file provided" }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type] || ".jpg";
    const buffer = Buffer.from(await file.arrayBuffer());

    // Limit to 10MB
    if (buffer.byteLength > 10 * 1024 * 1024) {
      return Response.json(
        { error: "File exceeds 10MB limit" },
        { status: 400 }
      );
    }

    const safeName = `dish-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    try {
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, safeName), buffer);
      // Serve via dynamic /api/uploads route so newly uploaded images work in both dev & production builds
      return Response.json({
        url: `/api/uploads/${safeName}`,
        storage: "disk",
      });
    } catch {
      // Fallback to inline base64 data URL if host filesystem is read-only (only for small files)
      if (buffer.byteLength > 1.5 * 1024 * 1024) {
        return Response.json(
          { error: "Upload storage unavailable for large file" },
          { status: 500 }
        );
      }
      const base64 = buffer.toString("base64");
      return Response.json({
        url: `data:${file.type || "image/jpeg"};base64,${base64}`,
        storage: "inline",
      });
    }
  } catch {
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}
