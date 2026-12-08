import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center pb-20 pt-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="h1 mt-3">Page not found</h1>
      <p className="lead mt-4 max-w-md">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/rooms" variant="secondary" plain>
          View rooms
        </ButtonLink>
      </div>
    </section>
  );
}
