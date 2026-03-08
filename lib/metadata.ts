import { Metadata } from "next";

export const baseMetadata: Metadata = {
    metadataBase: new URL("https://cv-optimizer.com"),
    title: {
        default: "CV | Optimizer Prototype",
        template: "%s | CV Optimizer",
    },
    description:
        "CV Optimizer is a customizable, modern resume builder that helps users craft professional resumes with ease. Currently in prototype phase.",
    keywords: [
        "resume builder",
        "cv generator",
        "cv optimizer",
        "modern resume template",
        "customizable cv",
        "nextjs resume app",
    ],
    authors: [{ name: "CV Optimizer Team" }],
    creator: "CV Optimizer Team",
    publisher: "CV Optimizer",

    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://cv-optimizer.com",
        title: "CV Optimizer — Build Better Resumes, Effortlessly",
        description:
            "Create beautiful, customizable resumes with CV Optimizer. Currently under development as a prototype.",
        siteName: "CV Optimizer",
        images: [
            {
                url: "/brand/cv-optimizer-preview.png",
                width: 1280,
                height: 720,
                alt: "CV Optimizer - Resume Builder UI Preview",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "CV Optimizer — Build Better Resumes, Effortlessly",
        description:
            "Create beautiful, customizable resumes with CV Optimizer. Currently under development as a prototype.",
        creator: "@cv_optimizer",
        images: ["/brand/cv-optimizer-preview.png"],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    verification: {
        google: "your-google-site-verification-code",
    },

    alternates: {
        canonical: "https://cv-optimizer.com",
    },

    icons: {
        icon: [
            { url: "/brand/favicon.png" },
            { url: "/brand/cv-optimizer-favicon.png", sizes: "180x180", type: "image/png" },
        ],
        apple: [{ url: "/brand/cv-optimizer-favicon.png" }],
    },

    other: {
        "msapplication-TileColor": "#ffffff",
        "theme-color": "#ffffff",
    },
};

// Optional: JSON-LD structured data
export const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "CV Optimizer",
    url: "https://cv-optimizer.com",
    description:
        "Customizable and modern resume builder prototype designed for professional resume creation.",
    applicationCategory: "Productivity",
    operatingSystem: "All",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
};
