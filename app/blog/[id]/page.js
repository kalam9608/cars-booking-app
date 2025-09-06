import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Image from "next/image";

export default function BlogDetailPage({ params }) {
  return (
    <div className="p-6">
      {/* ✅ Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/blog">Blogs</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Blog #{params?.id}</BreadcrumbPage>{" "}
            {/* ✅ Current Page */}
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ✅ Blog Content */}
       {/* ✅ Blog Image */}
      <div className="relative w-full h-64 md:h-96 mt-6 rounded-lg overflow-hidden">
        <Image
          src="/car-news-hero.jpg" // replace with your image
          alt="Car News Banner"
          fill
          className="object-cover"
        />
      </div>

      {/* ✅ Title & Meta */}
      <div className="mt-6">
        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
          Maruti Suzuki Swift की भारतीय बाजार में जबरदस्त डिमांड
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          By <span className="font-medium text-black">Amit Rawat</span> | June 23, 2025
        </p>
      </div>

      {/* ✅ Blog Content */}
      <article className="prose prose-lg mt-6">
        <p>
          मारुति सुजुकी Swift ने भारतीय कार बाजार में अपनी मजबूत पकड़ बना ली है। 4 जेनरेशन और 20 सालों में, 
          कंपनी ने इस मॉडल की 30 लाख यूनिट्स बेच दी हैं।
        </p>
        <p>
          Swift को उसके स्पोर्टी डिज़ाइन और बेहतरीन माइलेज के लिए जाना जाता है। खास तौर पर युवा वर्ग में इसकी डिमांड काफी ज्यादा है।
        </p>
        <h2>Swift Facelift जल्द</h2>
        <p>
          नई Swift फेसलिफ्ट वर्जन जल्द ही बाजार में लॉन्च होने वाली है, जिसमें नए फीचर्स और बेहतर सेफ्टी विकल्प होंगे।
        </p>
        <blockquote>“Swift की लोकप्रियता हमारे ग्राहकों के भरोसे का प्रमाण है।” — Maruti Suzuki</blockquote>
        <p>लॉन्च डेट और कीमत की जानकारी जल्द ही सामने आएगी।</p>
      </article>

      {/* ✅ Tags or Related Section */}
      <div className="mt-10 border-t pt-4 text-sm text-gray-500">
        Tags: <span className="text-black font-medium">#Swift #Maruti #CarNews</span>
      </div>
    </div>





  );
}
