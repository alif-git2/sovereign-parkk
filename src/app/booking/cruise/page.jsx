import CruiseBookingPage from "@/app/frontend/pages/booking/cruise";
import {
  getSeoMetadata,
  getSeoSchemaJson,
} from "@/app/backend/utils/seo";

import { getCruiseSchedulesServer } from "@/app/backend/controller/cruiseScheduleServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getSeoMetadata("/booking/cruise");
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function Page() {
  const schemaJson = await getSeoSchemaJson("/booking/cruise");

  const schedules = await getCruiseSchedulesServer();

  return (
    <>
      {schemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(schemaJson),
          }}
        />
      )}

      <CruiseBookingPage
        initialSchedules={schedules}
      />
    </>
  );
}