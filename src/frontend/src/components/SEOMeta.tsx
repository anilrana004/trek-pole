import { Helmet } from "react-helmet-async";

interface SEOMetaProps {
  title: string;
  description: string;
  image?: string;
  type?: string;
}

export function SEOMeta({
  title,
  description,
  image = "/assets/images/og-default.jpg",
  type = "website",
}: SEOMetaProps) {
  const fullTitle = `${title} | Trek Pole`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content={type} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="geo.region" content="IN-UT" />
      <meta name="geo.placename" content="Uttarkashi, Uttarakhand" />
      <meta name="ICBM" content="30.7267, 78.4356" />
    </Helmet>
  );
}
