import { ReactNode, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { JsonLd, createBreadcrumbItemsFromPath, createBreadcrumbSchema, BreadcrumbItem } from '@/components/JsonLd';



interface LayoutProps {
  children: ReactNode;
  breadcrumbItems?: BreadcrumbItem[];
}

// Last path announced, kept across page mounts so the first load does not steal focus.
let lastPathname: string | null = null;

export function Layout({ children, breadcrumbItems }: LayoutProps) {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // Move focus to the new page's content after in-app navigation, so keyboard and
  // screen reader users are not left on a link that no longer exists.
  useEffect(() => {
    const isNavigation = lastPathname !== null && lastPathname !== location.pathname;
    lastPathname = location.pathname;
    if (isNavigation && !location.hash) mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  const resolvedBreadcrumbs = breadcrumbItems || createBreadcrumbItemsFromPath(location.pathname);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <JsonLd data={createBreadcrumbSchema(resolvedBreadcrumbs)} />
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus({ preventScroll: true });
          mainRef.current?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 outline-none bg-white dark:bg-white/[0.02] ">
        {children}
      </main>
      <Footer />


    </div>
  );
}
