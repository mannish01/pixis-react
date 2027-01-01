import type { Metadata } from "next";
import { DocsContent } from "@/components/docs-content";
import { DocsFooter } from "@/components/docs-footer";
import { DocsHeader } from "@/components/docs-header";
import { DocsIntro } from "@/components/docs-intro";
import { DocsSearch } from "@/components/docs-search";
import { DocsSidebar } from "@/components/docs-sidebar";
import { ScrollProgress } from "@/components/interaction";

export const metadata: Metadata = {
  title: "Documentation — @mannish01/pixis-react",
  description:
    "Documentation for 935 pixel-art icons and brand logos: installation, quick start, API, icon names, pixel rules, color, the browser, build, FAQ, and license.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/docs/`,
  },
};

export default function DocsPage() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <ScrollProgress />
      <DocsHeader />
      <main>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <DocsIntro />
          <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
            <DocsSidebar />
            <div className="min-w-0">
              <DocsSearch />
              <DocsContent />
            </div>
          </div>
        </div>
      </main>
      <DocsFooter />
    </div>
  );
}