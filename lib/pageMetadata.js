const siteRoot = "https://technology-craft.com";

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Technology Craft - Technology that works for your business",
};

function createPageMetadata({ title, description, path, noIndex = false }) {
  const url = `${siteRoot}${path}`;
  const socialTitle = `${title} | Technology Craft`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      url,
      siteName: "Technology Craft",
      locale: "en_EG",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const homeMetadata = {
  ...createPageMetadata({
    title: "Technology that works for your business",
    description:
      "Technology Craft helps businesses build software, improve digital operations, and manage reliable IT infrastructure in Egypt and worldwide.",
    path: "/",
  }),
  title: {
    absolute: "Technology Craft | Technology that works for your business",
  },
};

export const aboutMetadata = createPageMetadata({
  title: "About Technology Craft",
  description:
    "Meet Technology Craft, a multidisciplinary partner for practical software, digital services, and reliable business IT.",
  path: "/about",
});

export const contactMetadata = createPageMetadata({
  title: "Contact Technology Craft",
  description:
    "Discuss your software, digital, or IT requirements with Technology Craft. Contact our team by email or project inquiry form.",
  path: "/contact",
});

export const servicesMetadata = createPageMetadata({
  title: "Software, IT & Digital Services",
  description:
    "Explore Technology Craft services: custom software, websites, mobile apps, IT infrastructure, digital growth, and creative design.",
  path: "/services",
});

export const termsMetadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Read the terms that govern Technology Craft services and project engagements.",
  path: "/terms",
  noIndex: true,
});

export const webDevMetadata = createPageMetadata({
  title: "Website & Web Application Development",
  description:
    "Custom business websites, e-commerce, and web applications designed for usability, performance, and maintainable growth.",
  path: "/services/service-info/web-dev",
});

export const webDesignsMetadata = createPageMetadata({
  title: "UI/UX Design for Websites & Apps",
  description:
    "User-focused UI/UX design for websites, applications, and digital products, from information architecture to polished interface design.",
  path: "/services/service-info/web-designs",
});

export const mobileDevMetadata = createPageMetadata({
  title: "Mobile App Development",
  description:
    "Mobile application design and development for businesses building useful iOS and Android experiences.",
  path: "/services/service-info/mobile-dev",
});

export const desktopAppsMetadata = createPageMetadata({
  title: "Custom Desktop Application Development",
  description:
    "Desktop software for business workflows, operations, and hardware integration, with maintenance planned beyond launch.",
  path: "/services/service-info/desktop-apps",
});

export const marketingMetadata = createPageMetadata({
  title: "Digital Marketing Services",
  description:
    "Digital strategy, social media, content, and campaign services shaped around your business goals and audience.",
  path: "/services/service-info/marketing",
});

export const seoMetadata = createPageMetadata({
  title: "SEO Services & Website Optimization",
  description:
    "Technical and on-page SEO services covering site structure, crawlability, metadata, content, and performance improvements.",
  path: "/services/service-info/seo",
});

export const itMetadata = createPageMetadata({
  title: "IT Support & Infrastructure in Egypt",
  description:
    "Business IT support in Egypt, including networks, Wi-Fi, CCTV, servers, access control, and ongoing maintenance.",
  path: "/services/service-info/it",
});

export const designsMetadata = createPageMetadata({
  title: "Graphic Design & Brand Identity",
  description:
    "Brand identity, graphic design, and visual content to help businesses communicate consistently across print and digital channels.",
  path: "/services/service-info/graphic-designs",
});

export const projectsMetadata = createPageMetadata({
  title: "Our Work & Capabilities",
  description:
    "Explore Technology Craft capabilities across software, IT infrastructure, digital growth, and design. Ask us for relevant project examples.",
  path: "/projects",
});