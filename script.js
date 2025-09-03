// Insert schema markup and dynamic content for SEO and reviews
window.addEventListener('DOMContentLoaded', function() {
  // Schema Markup
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Laguna Hills Ductless Pros",
    "image": "https://yourdomain.com/logo.png",
    "@id": "https://yourdomain.com/",
    "url": "https://yourdomain.com/",
    "telephone": "+18557721650",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Laguna Hills",
      "addressLocality": "Laguna Hills",
      "addressRegion": "CA",
      "postalCode": "92653, 92654, 92637, 92656",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.599,
      "longitude": -117.699
    },
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "187"
    },
    "review": [
      {
        "@type": "Review",
        "author": "Jessica M.",
        "datePublished": "2025-07-12",
        "reviewBody": "Outstanding service! Our ductless mini split was installed quickly and works perfectly.",
        "reviewRating": { "@type": "Rating", "ratingValue": "5" }
      },
      {
        "@type": "Review",
        "author": "Carlos R.",
        "datePublished": "2025-08-01",
        "reviewBody": "Called for an emergency water heater repair at 2am and they arrived within 30 minutes!",
        "reviewRating": { "@type": "Rating", "ratingValue": "5" }
      }
    ],
    "sameAs": [
      "https://www.facebook.com/lagunahillsductlesspros",
      "https://www.yelp.com/biz/laguna-hills-ductless-pros"
    ]
  };
  document.getElementById('schema-json').textContent = JSON.stringify(schema);
});
