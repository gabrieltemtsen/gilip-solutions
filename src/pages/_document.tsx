import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <meta
          name="description"
          content="Gilip Solutions — global web solutions, virtual internships, and tech events. Clear scopes, honest pricing."
        />
        <meta property="og:title" content="Gilip Solutions" />
        <meta
          property="og:description"
          content="Web solutions that solve real problems — custom builds, talent pathways, and community events."
        />
        <meta property="og:image" content="/G.png" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
