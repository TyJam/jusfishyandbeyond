
import { client } from "@/lib/sanity";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);

const baseUrl = "https://www.jusfishyandbeyond.com";
const pageUrl = `${baseUrl}/stories`;

const pageTitle = "Caribbean Food & Seafood Stories from Brooklyn";

const pageDescription =
  "Explore Caribbean food culture, seafood dishes, dining guides and catering inspiration from Jus Fishy & Beyond in Flatbush, Brooklyn.";

interface StoryPost {
  _id: string;
  title: string;
  description?: string;
  slug: {
    current: string;
  };
  _createdAt: string;
  mainImage?: {
    asset: {
      _ref: string;
      _type: string;
    };
    alt?: string;
  };
}

// 1. PAGE-SPECIFIC SEO METADATA
export const metadata: Metadata = {
  title: pageTitle,

  description: pageDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title: `${pageTitle} | Jus Fishy & Beyond`,
    description: pageDescription,
    url: pageUrl,
    siteName: "Jus Fishy & Beyond",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/jus-fishy-seafood-restaurant-flatbush-brooklyn.webp",
        alt: "Jus Fishy & Beyond seafood restaurant in Flatbush, Brooklyn",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Jus Fishy & Beyond`,
    description: pageDescription,
    images: [
      "/jus-fishy-seafood-restaurant-flatbush-brooklyn.webp",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

// 2. CONTENT REVALIDATION
export const revalidate = 3600;

export default async function BlogStories() {

  // 3. FETCH PUBLISHED SANITY ARTICLES
  const posts = await client.fetch<StoryPost[]>(
    `*[
      _type == "post" &&
      defined(slug.current) &&
      slug.current != "" &&
      !(_id in path("drafts.**"))
    ] | order(_createdAt desc) {
      _id,
      title,
      description,
      slug,
      _createdAt,
      mainImage
    }`,
    {},
    {
      perspective: "published",
      next: { revalidate: 3600 },
    }
  );

  // 4. COLLECTION PAGE STRUCTURED DATA
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,

    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    inLanguage: "en-US",

    publisher: {
      "@id": `${baseUrl}/#restaurant`,
    },

    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,

      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: `${baseUrl}/stories/${post.slug.current}`,
      })),
    },
  };

  return (
    <section className="bg-white min-h-screen p-6 md:p-20 pb-40">

      {/* COLLECTION PAGE JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* 5. EDITORIAL HEADER */}
      <header className="max-w-6xl mx-auto mb-20 border-b border-stone-100 pb-10">

        <h1 className="text-7xl font-serif text-[#1B4D3E] mb-6 tracking-tighter">
          Stories
          <span className="text-[#A8B475]">.</span>
        </h1>

        <p className="text-stone-500 text-xs tracking-[0.3em] uppercase font-bold">
          The Craft • The Culture • The Catch
        </p>

        {/* SEO EDITORIAL INTRODUCTION */}
        <div className="max-w-3xl mt-8 space-y-4">

          <p className="text-slate-700 text-sm leading-relaxed font-medium">
            Discover the flavors, traditions and stories behind
            Caribbean seafood in Brooklyn. From signature BBQ
            salmon and steamed snapper to Caribbean culinary
            traditions, explore the food and culture that
            inspire Jus Fishy &amp; Beyond.
          </p>

          <p className="text-slate-700 text-sm leading-relaxed font-medium">
            Our stories bring together seafood dining guides,
            local food discoveries, Caribbean catering
            inspiration and the culinary heritage of Flatbush.
            Whether you are exploring new dishes, planning a
            celebration or discovering the neighborhood,
            there is always something new to experience.
          </p>

          <p className="text-slate-700 text-sm leading-relaxed font-medium">
            Explore our{" "}
            <Link
              href="/menu"
              className="text-[#1B4D3E] underline underline-offset-4 hover:text-black transition-colors"
            >
              Caribbean seafood menu
            </Link>
            {" "}or discover our{" "}
            <Link
              href="/catering"
              className="text-[#1B4D3E] underline underline-offset-4 hover:text-black transition-colors"
            >
              catering services in Brooklyn
            </Link>
            {" "}for your next gathering.
          </p>

        </div>
      </header>

      {/* 6. STORIES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24 max-w-6xl mx-auto">

        {posts.map((post) => (
          <article key={post._id} className="group">

            <Link href={`/stories/${post.slug.current}`}>

              {/* ARTICLE IMAGE */}
              <div className="overflow-hidden rounded-[2.5rem] bg-stone-100 aspect-video mb-8 relative shadow-sm group-hover:shadow-xl transition-all duration-700">

                {post.mainImage?.asset && (
                  <Image
                    src={builder
                      .image(post.mainImage)
                      .width(1200)
                      .height(675)
                      .fit("crop")
                      .auto("format")
                      .quality(80)
                      .url()}
                    alt={post.mainImage.alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    unoptimized
                  />
                )}

              </div>

              {/* ARTICLE DATE */}
              <time
                dateTime={post._createdAt}
                className="text-[10px] font-black tracking-[0.4em] text-[#A8B475] uppercase mb-4 block"
              >
                {new Date(post._createdAt).toLocaleDateString(
                  "en-US",
                  {
                    month: "long",
                    year: "numeric",
                    timeZone: "America/New_York",
                  }
                )}
              </time>

              {/* ARTICLE TITLE */}
              <h2 className="text-4xl font-serif italic text-[#1B4D3E] group-hover:text-black transition-colors leading-tight mb-4">
                {post.title}
              </h2>

              {/* ARTICLE DESCRIPTION */}
              {post.description && (
                <p className="text-slate-700 text-sm leading-relaxed line-clamp-3 font-medium">
                  {post.description}
                </p>
              )}

              {/* EDITORIAL HOVER EFFECT */}
              <div className="mt-6 h-[1px] w-12 bg-[#A8B475] group-hover:w-24 transition-all duration-500" />

            </Link>
          </article>
        ))}

      </div>

      {/* EMPTY STATE */}
      {posts.length === 0 && (
        <p className="max-w-6xl mx-auto text-slate-700 text-sm">
          New stories are coming soon. In the meantime,
          explore our{" "}
          <Link
            href="/menu"
            className="text-[#1B4D3E] underline"
          >
            seafood menu
          </Link>
          .
        </p>
      )}

    </section>
  );
}
