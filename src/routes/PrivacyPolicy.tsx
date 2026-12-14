import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Registrar la ruta en TanStack Router
const PRIVACY_URL = "https://decobayinteriors.com/PrivacyPolicy";
const PRIVACY_TITLE = "Privacy Policy | DECOBAY — San Ramon, CA";
const PRIVACY_DESCRIPTION =
  "Read DECOBAY Interiors LLC's privacy policy: how we protect your personal information and keep your residential and commercial design project confidential.";

export const Route = createFileRoute("/PrivacyPolicy")({
  head: () => ({
    meta: [
      { title: PRIVACY_TITLE },
      { name: "description", content: PRIVACY_DESCRIPTION },
      { property: "og:title", content: PRIVACY_TITLE },
      { property: "og:description", content: PRIVACY_DESCRIPTION },
      { property: "og:url", content: PRIVACY_URL },
      { name: "twitter:title", content: PRIVACY_TITLE },
      { name: "twitter:description", content: PRIVACY_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: PRIVACY_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Privacy Policy | DECOBAY Interiors LLC",
          url: PRIVACY_URL,
          inLanguage: "en-US",
          publisher: { "@id": "https://decobayinteriors.com/#business" },
        }),
      },
    ],
  }),
  component: Privacy,
});

function PrivacyPolicy() {
  return (
    <>
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 bg-background text-foreground min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto bg-card p-8 sm:p-12 rounded-xl border border-border shadow-sm w-full">
          
          <header className="border-b border-border pb-6 mb-8 text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Privacy Policy for <span className="text-accent">Decobay Interiors LLC</span>
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleDateString("en-US", { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <p className="mt-4 text-base text-muted-foreground max-w-3xl">
              At Decobay Interiors LLC, we are committed to protecting your privacy and ensuring the security of your personal 
              information when you engage with our residential & commercial design, architecture, structural planning, and landscape design services in The Bay Area, California, USA.
            </p>
          </header>

          <div className="prose prose-sm sm:prose max-w-none text-muted-foreground leading-relaxed space-y-6">
            
            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              1. Information We Collect
            </h2>
            <p>
              We may collect personal identification information from you in various ways, including when you visit our site, fill out a project inquiry form, subscribe to our newsletter, or book a consultation. This information may include:
            </p>
            
            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
              Contact Data
            </h3>
            <p>Name, email address, phone number, and physical or mailing address.</p>
            
            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
              Project & Architectural Details
            </h3>
            <p>Information regarding your property location in the Bay Area, lot dimensions, structural preferences, project scope, spatial requirements, and estimated budget.</p>
            
            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
              Technical Data
            </h3>
            <p>IP address, browser type, and usage data collected automatically through cookies when interacting with our digital blueprints, high-definition galleries, and 3D renders.</p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              2. How We Use Your Information
            </h2>
            <p>
              The information we collect is utilized to deliver a tailored, high-end residential and commercial design experience. Specifically, we use your data to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Process, review, and respond to your architectural, structural, and remodeling inquiries.</li>
              <li>Schedule consultations, site visits, and coordinate project development in the Bay Area.</li>
              <li>Optimize our website performance, ensuring that immersive media, CAD renders, and 360-degree virtual walkthroughs load smoothly on your device.</li>
              <li>Send periodic updates, lookbooks, or project milestones regarding our services.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              3. Architectural Assets and Media Protection
            </h2>
            <p>
              We treat all architectural layouts, structural floor plans, site surveys, and property photographs provided by clients or prospects with the highest level of confidentiality. Before-and-after photographs, 3D renderings, and spatial designs generated during our collaboration will only be displayed on our public portfolio or marketing assets with explicit client consent.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              4. Data Retention and Security
            </h2>
            <p>
              We adopt robust data collection, storage practices, and security measures to protect your personal files and property plans against unauthorized access, alteration, or disclosure. Your sensitive details are stored securely, and we do not sell, trade, or rent client information to third-party marketing agencies.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              5. Cookies and Interactive Elements
            </h2>
            <p>
              Our website uses cookies to enhance user navigation and track engagement with our portfolio assets. Cookies help us understand user behavior, allowing us to continuously refine our digital interface and showcase our work effectively. You can adjust your browser settings to refuse cookies, though some interactive features may not function as intended.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              6. Changes to This Privacy Policy
            </h2>
            <p>
              We reserve the right to update or modify this Privacy Policy at any time to reflect changes in our operational, legal, or regulatory practices in California. We encourage users to frequently check this page to stay informed about how we protect personal information.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
              7. Contact Information
            </h2>
            <p>
              If you have any questions about this Privacy Policy or our design services, please don't hesitate to contact us.
            </p>

            {/* ✅ Bloque de dirección postal dentro de la sección de contacto */}
            <div className="mt-4 p-4 bg-muted/40 rounded-lg border border-border">
              <p className="text-sm font-semibold text-foreground">Mailing Address</p>
              <p className="text-sm text-muted-foreground mt-1">
                Decobay Interiors LLC<br />
                3032 Promontory Cir<br />
                San Ramon, CA 94583<br />
                United States
              </p>
            </div>

          </div>

          <footer className="border-t border-border mt-12 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Decobay Interiors LLC</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Address: 3032 Promontory Cir, San Ramon, CA 94583, USA<br />
                  Email: Susan@decobaydesign.com<br />
                  Phone: +1-408-410-7671
                </p>
              </div>
              
              <div className="text-center sm:text-right">
                <p className="text-sm font-semibold text-foreground">Services</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Architecture · Residential & Commercial · Hardscape & Landscape
                </p>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-border/50 text-center">
              <p className="text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} Decobay Interiors LLC. All rights reserved.
              </p>
            </div>
          </footer>

        </div>
      </main>
    </>
  );
}

export default function Privacy() {
  return (
    <>
      <Header />
      <PrivacyPolicy />
      <Footer />
    </>
  );
}


// import React from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";

// // Registrar la ruta en TanStack Router
// const PRIVACY_URL = "https://decobayinteriors.com/PrivacyPolicy";
// const PRIVACY_TITLE = "Privacy Policy | DECOBAY Interiors — San Ramon, CA";
// const PRIVACY_DESCRIPTION =
//   "Read DECOBAY Interiors LLC's privacy policy: how we protect your personal information and keep your architectural and interior design project confidential.";

// export const Route = createFileRoute("/PrivacyPolicy")({
//   head: () => ({
//     meta: [
//       { title: PRIVACY_TITLE },
//       { name: "description", content: PRIVACY_DESCRIPTION },
//       { property: "og:title", content: PRIVACY_TITLE },
//       { property: "og:description", content: PRIVACY_DESCRIPTION },
//       { property: "og:url", content: PRIVACY_URL },
//       { name: "twitter:title", content: PRIVACY_TITLE },
//       { name: "twitter:description", content: PRIVACY_DESCRIPTION },
//     ],
//     links: [{ rel: "canonical", href: PRIVACY_URL }],
//     scripts: [
//       {
//         type: "application/ld+json",
//         children: JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "WebPage",
//           name: "Privacy Policy | DECOBAY Interiors LLC",
//           url: PRIVACY_URL,
//           inLanguage: "en-US",
//           publisher: { "@id": "https://decobayinteriors.com/#business" },
//         }),
//       },
//     ],
//   }),
//   component: Privacy,
// });

// function PrivacyPolicy() {
//   return (
//     <>

//       <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 bg-background text-foreground min-h-screen flex items-center">
//         <div className="max-w-4xl mx-auto bg-card p-8 sm:p-12 rounded-xl border border-border shadow-sm w-full">
          
//           <header className="border-b border-border pb-6 mb-8 text-center sm:text-left">
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
//               Privacy Policy for <span className="text-accent">Decobay Interiors LLC</span>
//             </h1>
//             <p className="mt-3 text-sm text-muted-foreground">
//               Last updated: {new Date().toLocaleDateString("en-US", { 
//                 year: 'numeric', 
//                 month: 'long', 
//                 day: 'numeric' 
//               })}
//             </p>
//             <p className="mt-4 text-base text-muted-foreground max-w-3xl">
//               At Decobay Interiors LLC, we are committed to protecting your privacy and ensuring the security of your personal 
//               information when you engage with our architecture, structural planning, interior design, and landscape design services in The Bay Area, California, USA.
//             </p>
//           </header>

//           <div className="prose prose-sm sm:prose max-w-none text-muted-foreground leading-relaxed space-y-6">
            
//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               1. Information We Collect
//             </h2>
//             <p>
//               We may collect personal identification information from you in various ways, including when you visit our site, fill out an architectural project inquiry form, subscribe to our newsletter, or book a consultation. This information may include:
//             </p>
            
//             <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
//               Contact Data
//             </h3>
//             <p>Name, email address, phone number, and physical or mailing address.</p>
            
//             <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
//               Project & Architectural Details
//             </h3>
//             <p>Information regarding your property location in the Bay Area, lot dimensions, structural preferences, project scope, spatial requirements, and estimated budget.</p>
            
//             <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
//               Technical Data
//             </h3>
//             <p>IP address, browser type, and usage data collected automatically through cookies when interacting with our digital blueprints, high-definition galleries, and 3D architectural renders.</p>

//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               2. How We Use Your Information
//             </h2>
//             <p>
//               The information we collect is utilized to deliver a tailored, high-end architectural and design experience. Specifically, we use your data to:
//             </p>
//             <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
//               <li>Process, review, and respond to your architectural, structural, and interior remodeling inquiries.</li>
//               <li>Schedule architectural consultations, site visits, and coordinate project development in the Bay Area.</li>
//               <li>Optimize our website performance, ensuring that immersive media, CAD renders, and 360-degree virtual walkthroughs load smoothly on your device.</li>
//               <li>Send periodic updates, architectural lookbooks, or project milestones regarding our services.</li>
//             </ul>

//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               3. Architectural Assets and Media Protection
//             </h2>
//             <p>
//               We treat all architectural layouts, structural floor plans, site surveys, and property photographs provided by clients or prospects with the highest level of confidentiality. Before-and-after photographs, 3D renderings, and spatial designs generated during our collaboration will only be displayed on our public portfolio or marketing assets with explicit client consent.
//             </p>

//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               4. Data Retention and Security
//             </h2>
//             <p>
//               We adopt robust data collection, storage practices, and security measures to protect your personal files and property plans against unauthorized access, alteration, or disclosure. Your sensitive details are stored securely, and we do not sell, trade, or rent client information to third-party marketing agencies.
//             </p>

//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               5. Cookies and Interactive Elements
//             </h2>
//             <p>
//               Our website uses cookies to enhance user navigation and track engagement with our architectural portfolio assets. Cookies help us understand user behavior, allowing us to continuously refine our digital interface and showcase our work effectively. You can adjust your browser settings to refuse cookies, though some interactive features may not function as intended.
//             </p>

//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               6. Changes to This Privacy Policy
//             </h2>
//             <p>
//               We reserve the right to update or modify this Privacy Policy at any time to reflect changes in our operational, legal, or regulatory practices in California. We encourage users to frequently check this page to stay informed about how we protect personal information.
//             </p>

//             <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
//               7. Contact Information
//             </h2>
//             <p>
//               If you have any questions about this Privacy Policy or our architectural services, please don't hesitate to contact us.
//             </p>

//             {/* ✅ AÑADIDO: Bloque de dirección postal dentro de la sección de contacto */}
//             <div className="mt-4 p-4 bg-muted/40 rounded-lg border border-border">
//               <p className="text-sm font-semibold text-foreground">Mailing Address</p>
//               <p className="text-sm text-muted-foreground mt-1">
//                 Decobay Interiors LLC<br />
//                 3032 Promontory Cir<br />
//                 San Ramon, CA 94583<br />
//                 United States
//               </p>
//             </div>

//           </div>

//           <footer className="border-t border-border mt-12 pt-6">
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-sm font-semibold text-foreground">Decobay Interiors LLC</p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   {/* ✅ AÑADIDO: Dirección física reemplaza la línea genérica "Location: The Bay Area..." */}
//                   Address: 3032 Promontory Cir, San Ramon, CA 94583, USA<br />
//                   Email: Susan@decobaydesign.com<br />
//                   Phone: +1-408-410-7671
//                 </p>
//               </div>
              
//               <div className="text-center sm:text-right">
//                 <p className="text-sm font-semibold text-foreground">Services</p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Architecture · Interior Design · Hardscape & Landscape
//                 </p>
//               </div>
//             </div>
            
//             <div className="mt-6 pt-4 border-t border-border/50 text-center">
//               <p className="text-xs text-muted-foreground">
//                 &copy; {new Date().getFullYear()} Decobay Interiors LLC. All rights reserved.
//               </p>
//             </div>
//           </footer>

//         </div>
//       </main>
//     </>
//   );
// }

// export default function Privacy() {
//   return (
//     <>
//       <Header />
//       <PrivacyPolicy />
//       <Footer />
//     </>
//   );
// }
