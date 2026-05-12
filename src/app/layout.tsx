'use client'

import React from "react";
import "./globals.css";
import {AppHeader} from "@/components/AppHeader";
import {AppFooter} from "@/components/AppFooter";
import {usePathname} from "next/navigation";

type RootLayoutType = {
  children: React.ReactNode;
};

export default function RootLayout({children}: RootLayoutType) {
  const pathname = usePathname();

  const noWrapperRoutes = ['/map', '/registration'];
  const noHeaderRoutes = ['/login', '/registration', '/verify-email'];
  const noFooterRoutes = ['/login', '/registration', '/verify-email', '/map'];

  const isWrapper = noWrapperRoutes.includes(pathname);
  const isHeader = noHeaderRoutes.includes(pathname);
  const isFooter = noFooterRoutes.includes(pathname);

  return (
    <html lang="en">
    <body className='body'>
    {!isHeader && <AppHeader/>}
    <main className='main'>
      <div
        className={!isWrapper ? 'main__content main__content__width' : 'main__content'}>
        {children}
      </div>
    </main>
    {!isFooter && <AppFooter/>}
    </body>
    </html>
  );
};
