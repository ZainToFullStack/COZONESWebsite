import { SitemapStream, streamToPromise } from "sitemap";
import { createWriteStream } from "fs";

const links = [
    { url: '/', priority: 1.0 },
    { url: '/blog', priority: 0.8 },
    { url: '/faq', priority: 0.8 },
    { url: '/survey', priority: 0.8 },
    { url: '/services/cozone', priority: 0.8 },
    { url: '/services/itservices', priority: 0.8 },
    { url: '/vision&mission', priority: 0.8 },
    { url: '/vision&mission#researchs', priority: 0.8 },
];

const sitemap = new SitemapStream({ hostname: 'https://co-zones.site/' });

// Write all links to the sitemap
links.forEach((link) => {
    sitemap.write(link);
});

sitemap.end();

// Create the sitemap XML and then write it to file
const abc = streamToPromise(sitemap).then((xml) => {
    // Write the XML to file
    console.log(xml.toString())
    createWriteStream("./public/sitemap.xml").write(xml);
    console.log("Sitemap created successfully");
}).catch((err) => {
    console.error("Error creating sitemap:", err);
});