import { notFound } from "next/navigation";
import { getPageBySlug } from "../../lib/api";

export default async function DynamicPage(props) {
  const params = await props.params;

  const slugArray = params?.slug || [];

  // homepage is handled by app/page.js
  if (!slugArray.length) {
    notFound();
  }

  const slug = slugArray[slugArray.length - 1];

  console.log("Resolved slug:", slug);

  const page = await getPageBySlug(slug);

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
