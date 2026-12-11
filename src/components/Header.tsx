
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo2027 from "@/assets/logo2027.png";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentPath = useRouterState({ select: (s) => s.location.pathname });
  const isHome = currentPath === "/";

  const sectionLink = (hash: string, label: string) => {
    const cls = "hover:text-accent transition-colors";
    return isHome ? (
      <a className={cls} href={`#${hash}`}>
        {label}
      </a>
    ) : (
      <Link className={cls} to="/" hash={hash}>
        {label}
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          {/* Contenedor 5:3 */}
          <div className="h-12 md:h-22 aspect-[5/3] overflow-hidden flex items-center justify-center">
            <img
              src={logo2027}
              alt="DECOBAY Interiors"
              // Agregamos transition-transform para animar el cambio de escala
              // Agregamos scale-105 condicionado al estado 'scrolled' (5% más grande)
              className={`w-full h-full object-contain object-center transition-transform duration-500 ease-out ${
                scrolled ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {sectionLink("philosophy", "Philosophy")}
          {sectionLink("projects", "Projects")}
          {sectionLink("services", "Services")}
          <span className="h-4 w-px bg-border" />
          {/* <Link className="hover:text-accent transition-colors" to="/sarita">Sarita</Link> */}
        </nav>
      </div>
    </header>
  );
}


// import { Link, useRouterState } from "@tanstack/react-router";
// import { useEffect, useState } from "react";

// export function Header() {
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const currentPath = useRouterState({ select: (s) => s.location.pathname });
//   const isHome = currentPath === "/";

//   const sectionLink = (hash: string, label: string) => {
//     const cls = "hover:text-accent transition-colors";
//     return isHome ? (
//       <a className={cls} href={`#${hash}`}>
//         {label}
//       </a>
//     ) : (
//       <Link className={cls} to="/" hash={hash}>
//         {label}
//       </Link>
//     );
//   };

//   return (
//     <header
//       className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
//         scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/60" : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
//         <Link to="/" className="flex items-center">
//           {/* Contenedor 5:3 = 100% ancho x 60% alto (recorta 20% arriba y 20% abajo) */}
//           <div className="h-14 md:h-28 aspect-[5/3] overflow-hidden flex items-center justify-center">
//             <img
//               src="https://live.staticflickr.com/65535/55702281157_834d0e416c.jpg"
//               alt="DECOBAY Interiors"
//               className="w-full h-full object-cover object-center"
//             />
//           </div>
//         </Link>

//         <nav className="hidden md:flex items-center gap-8 text-sm">
//           {sectionLink("philosophy", "Philosophy")}
//           {sectionLink("projects", "Projects")}
//           {sectionLink("services", "Services")}
//           <span className="h-4 w-px bg-border" />
//           {/* <Link className="hover:text-accent transition-colors" to="/sarita">Sarita</Link> */}
//         </nav>
//       </div>
//     </header>
//   );
// }




// import { Link, useRouterState } from "@tanstack/react-router";
// import { useEffect, useState } from "react";

// export function Header() {
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const currentPath = useRouterState({ select: (s) => s.location.pathname });
//   const isHome = currentPath === "/";

//   const sectionLink = (hash: string, label: string) => {
//     const cls = "hover:text-accent transition-colors";
//     return isHome ? (
//       <a className={cls} href={`#${hash}`}>
//         {label}
//       </a>
//     ) : (
//       <Link className={cls} to="/" hash={hash}>
//         {label}
//       </Link>
//     );
//   };

//   return (
//     <header
//       className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
//         scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/60" : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
//         <Link to="/" className="font-display text-xl md:text-2xl tracking-wide">
//           DECOBAY <span className="text-muted-foreground">Interiors</span>
//         </Link>
//         <nav className="hidden md:flex items-center gap-8 text-sm">
//           {sectionLink("philosophy", "Philosophy")}
//           {sectionLink("projects", "Projects")}
//           {sectionLink("services", "Services")}
//           <span className="h-4 w-px bg-border" />
//           {/* <Link className="hover:text-accent transition-colors" to="/sarita">Sarita</Link> */}
//         </nav>
//       </div>
//     </header>
//   );
// }
