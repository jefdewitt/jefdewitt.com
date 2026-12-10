import { ArrowLink, PageIntro } from "@/components/ui";

export default function NotFound() {
  return (
    <PageIntro eyebrow="404" title="This page isn't here.">
      <p>It may have moved, or it was never written.</p>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-ink">
        <ArrowLink href="/">Home</ArrowLink>
        <ArrowLink href="/tools">Tools</ArrowLink>
        <ArrowLink href="/explore">Explore</ArrowLink>
      </div>
    </PageIntro>
  );
}
