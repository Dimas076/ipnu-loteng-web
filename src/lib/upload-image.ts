import axios from "@/lib/axios";

export interface CompressImageOptions {
  maxDimension?: number;
  quality?: number;
  minBytesToCompress?: number;
  preserveTransparency?: boolean;
}

/**
 * Compresses an image File in the browser using an offscreen canvas before upload.
 * Non-image files (e.g., PDFs) or SVGs/GIFs are returned unchanged.
 */
export async function compressImageBeforeUpload(
  file: File,
  options: CompressImageOptions = {}
): Promise<File> {
  const {
    maxDimension = 1440,
    quality = 0.82,
    minBytesToCompress = 180 * 1024,
    preserveTransparency = file.type === "image/png",
  } = options;

  if (
    !file.type.startsWith("image/") ||
    file.type === "image/svg+xml" ||
    file.type === "image/gif"
  ) {
    return file;
  }

  // Skip canvas pass if already lightweight and not huge
  if (file.size <= minBytesToCompress) {
    return file;
  }

  try {
    const img = await loadImageFromFile(file);
    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const outputType = preserveTransparency ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, outputType, quality)
    );

    if (!blob || blob.size >= file.size) {
      return file;
    }

    const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
    const ext = outputType === "image/png" ? "png" : "jpg";
    return new File([blob], `${baseName}.${ext}`, {
      type: outputType,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}

/**
 * Compresses an image file (when applicable) and uploads it to /api/upload.
 * Returns the public URL of the uploaded file.
 */
export async function uploadImageFile(
  file: File,
  options?: CompressImageOptions
): Promise<string> {
  const preparedFile = await compressImageBeforeUpload(file, options);
  const formData = new FormData();
  formData.append("file", preparedFile);

  const res = await axios.post("/api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  if (!res.data?.success || !res.data?.url) {
    throw new Error(res.data?.error || "Gagal mengunggah gambar");
  }

  return res.data.url as string;
}
