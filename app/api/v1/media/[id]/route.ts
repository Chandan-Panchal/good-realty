import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getSessionUser, getAdminSessionUser } from "@/lib/auth";
import { readStore } from "@/lib/store";

export const runtime = "nodejs";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^media-[a-f0-9-]+$/.test(id)) return new NextResponse(null, { status: 404 });
  const store = readStore();
  const media = store.media?.find((m) => m.id === id);
  if (!media) return new NextResponse(null, { status: 404 });
  const url = "/api/v1/media/" + id;

  const publicFile =
    media.purpose !== "verification" &&
    store.listings.some(
      (l) =>
        l.status === "LIVE" &&
        !l.privateListing &&
        !l.deletedAt &&
        [...l.images, ...l.floorPlans, ...l.videos].includes(url)
    );

  const user = publicFile ? null : (await getSessionUser()) ?? (await getAdminSessionUser());
  if (!publicFile) {
    if (!user) return new NextResponse(null, { status: 404 });
    const isOwnerOrAdmin = user.id === media.ownerId || user.roles.includes("admin");
    let isAuthorizedMember = false;
    if (!isOwnerOrAdmin && media.purpose !== "verification") {
      const activeMembership = store.memberships.find(
        (m) => m.userId === user.id && ["ACTIVE", "PAID"].includes(m.status)
      );
      if (activeMembership) {
        const grantedListingIds = new Set(
          (store.privateAccess || [])
            .filter((pa) => pa.membershipId === activeMembership.id && pa.status === "granted")
            .map((pa) => pa.listingId)
        );
        isAuthorizedMember = store.listings.some(
          (l) =>
            l.status === "LIVE" &&
            l.privateListing &&
            grantedListingIds.has(l.id) &&
            [...l.images, ...l.floorPlans, ...l.videos].includes(url)
        );
      }
    }
    if (!isOwnerOrAdmin && !isAuthorizedMember) {
      return new NextResponse(null, { status: 404 });
    }
  }

  const file = path.join(process.cwd(), ".data", "media", id);
  if (!fs.existsSync(file)) return new NextResponse(null, { status: 404 });
  return new NextResponse(new Uint8Array(fs.readFileSync(file)), {
    headers: {
      "Content-Type": media.type,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": publicFile ? "public, max-age=60" : "private, no-store",
    },
  });
}
