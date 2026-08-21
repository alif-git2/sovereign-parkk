import mongoose from "mongoose";
import SeoGlobalSetting from "@/app/backend/models/seoGlobalSetting";
import { buildAbsoluteUrl } from "@/app/backend/utils/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing.");
  }

  await mongoose.connect(mongoUri);
}

function getDefaultRobotsTxt(globalSeo = {}) {
  const sitemapUrl = buildAbsoluteUrl("/sitemap.xml", globalSeo);

  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /backend/",
    "Disallow: /api/",
    "Disallow: /customer/dashboard",
    "Disallow: /booking/payment",
    "Disallow: /booking/paypal",
    "Disallow: /booking/success",
    "",
    `Sitemap: ${sitemapUrl}`,
    "",
  ].join("\n");
}

export async function GET() {
  try {
    await connectToDatabase();

    const globalSeo = (await SeoGlobalSetting.findOne({}).lean()) || {};
    const customRobots = String(globalSeo.robots_txt || "").trim();

    const robotsTxt = customRobots || getDefaultRobotsTxt(globalSeo);

    return new Response(robotsTxt, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    const fallbackRobotsTxt = [
      "User-agent: *",
      "Allow: /",
      "Disallow: /admin/",
      "Disallow: /backend/",
      "Disallow: /api/",
      "Disallow: /customer/dashboard",
      "Disallow: /booking/payment",
      "Disallow: /booking/paypal",
      "Disallow: /booking/success",
      "",
      `Sitemap: ${
        process.env.NEXT_PUBLIC_APP_URL ||
        process.env.NEXT_PUBLIC_SITE_URL ||
        "http://localhost:3000"
      }/sitemap.xml`,
      "",
    ].join("\n");

    return new Response(fallbackRobotsTxt, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
}
