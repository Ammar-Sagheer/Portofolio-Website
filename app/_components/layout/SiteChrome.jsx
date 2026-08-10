export default function SiteChrome({ navbar, footer, children }) {
  return (
    <>
      {navbar}
      <main id="top" className="relative">
        {children}
      </main>
      {footer}
    </>
  );
}
