const fallbackUrl = "https://vishaal-s-portfolio.vercel.app";

export function getSiteUrl() {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined;

  return (explicitUrl || vercelUrl || fallbackUrl).replace(/\/$/, "");
}
