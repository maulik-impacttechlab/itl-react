import { notFound } from "next/navigation";
import { getPageById } from "../lib/api";

export default async function HomePage() {
  const HOME_PAGE_ID = 86;

  const page = await getPageById(HOME_PAGE_ID);

  if (!page) {
    notFound();
  }

  return (
    <main className="page-content">

      <div
        dangerouslySetInnerHTML={{
          __html: page.content.rendered,
        }}
      />
    </main>
  );
}
