import prisma from "@/lib/prisma";
import { slugifyTitle } from "@/lib/seo";

/**
 * Generates a unique slug for a Berita record from its title or explicit slug input.
 */
export async function generateUniqueBeritaSlug(
  rawSource: string,
  excludeId?: number
): Promise<string> {
  const baseSlug = slugifyTitle(rawSource) || `berita-${Date.now()}`;
  let candidate = baseSlug;
  let counter = 2;

  while (true) {
    const existing = await prisma.berita.findFirst({
      where: {
        slug: candidate,
        ...(excludeId !== undefined ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    if (!existing) {
      return candidate;
    }

    candidate = `${baseSlug}-${counter}`;
    counter += 1;
  }
}
