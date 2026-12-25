// "use client";
// import React, { useState } from "react";
// import { usePathname } from "next/navigation";
// import { motion, useScroll, useMotionValueEvent } from "framer-motion";
// import { cn } from "@/lib/utils";
// import NavLink from "../NavLink";

// export type NavItem = {
//   name: string;
//   link: string;
//   icon?: JSX.Element;
//   // "right" pushes the item to the right side of the bar, anything else stays on the left
//   side?: "left" | "right";
// };

// // "/a-propos/" and "/a-propos" are the same page
// const normalize = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

// export const FloatingNav = ({
//   navItems,
//   className,
//   ariaLabel = "Navigation principale",
//   hideOnScroll = true,
// }: {
//   navItems: NavItem[];
//   className?: string;
//   ariaLabel?: string;
//   // true: the bar hides when scrolling down and comes back when scrolling up.
//   // false: the bar always stays visible (used on project pages)
//   hideOnScroll?: boolean;
// }) => {
//   const { scrollYProgress } = useScroll();
//   const pathname = usePathname();

//   // A link is "active" when it points to the page we are on.
//   // Links with a # (sections of a page) are never active: the bar cannot know which section is on screen
//   const isActive = (link: string) =>
//     !link.includes("#") && normalize(link) === normalize(pathname ?? "");

//   // Visible at first, so the nav shows in the hero section
//   const [visible, setVisible] = useState(true);

//   useMotionValueEvent(scrollYProgress, "change", (current) => {
//     if (!hideOnScroll || typeof current !== "number") return;
//     const direction = current - (scrollYProgress.getPrevious() ?? 0);

//     if (scrollYProgress.get() < 0.05) {
//       setVisible(true);
//     } else {
//       // Scrolling up shows the nav, scrolling down hides it
//       setVisible(direction < 0);
//     }
//   });

//   // Two groups: the main links on the left, the "right" ones (contact) on the right
//   const leftItems = navItems.filter((item) => item.side !== "right");
//   const rightItems = navItems.filter((item) => item.side === "right");

//   // The bar spans the full width but must not block clicks on the page behind it,
//   // so only the link groups receive pointer events (and only while visible)
//   const groupPointer = visible ? "pointer-events-auto" : "pointer-events-none";

//   return (
//     // mix-blend-difference MUST be on this fixed element itself: a blend mode on a child
//     // would only blend with its own (transparent) parent and have no visible effect
//     <motion.div
//       initial={{ opacity: 1, y: -100 }}
//       animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
//       transition={{ duration: 0.2 }}
//       // Keyboard users tabbing into a hidden nav must see it again
//       onFocusCapture={() => setVisible(true)}
//       style={{ pointerEvents: "none" }}
//       className={cn(" col-start-1 fixed inset-x-0 top-0 z-[5000] text-white mix-blend-difference", className)}
//     >
//       <nav
//         aria-label={ariaLabel}
//         className="flex items-start  justify-between px-4 pt-3 md:px-7 md:pt-5"
//       >
//         <div className={cn("flex flex-wrap gap-x-4 md:gap-x-8", groupPointer)}>
//           {leftItems.map((item) => (
//             <NavLink
//               key={item.link}
//               href={item.link}
//               label={item.name}
//               active={isActive(item.link)}
//             />
//           ))}
//         </div>

//         {rightItems.length > 0 && (
//           <div className={cn("flex flex-wrap gap-x-4 md:gap-x-8", groupPointer)}>
//             {rightItems.map((item) => (
//               <NavLink
//                 key={item.link}
//                 href={item.link}
//                 label={item.name}
//                 underline
//                 active={isActive(item.link)}
//               />
//             ))}
//           </div>
//         )}
//       </nav>
//     </motion.div>
//   );
// };


"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import NavLink from "../NavLink";

export type NavItem = {
  name: string;
  link: string;
  icon?: JSX.Element;
  // "right" pushes the item to the right side of the bar, anything else stays on the left
  side?: "left" | "right";
};

// Size of the logo. The height matches the text of the links (h-5 on phones, h-6 from md up).
// For a wide logo, only increase the width: for example "h-5 w-14 md:h-6 md:w-16"
const LOGO_SIZE = "h-6 w-6 md:h-8 md:w-8";

// The logo file is used as a MASK: only its shape counts, and it is filled with the current
// text color (white in the nav). Thanks to that, the nav's blend mode adapts it to the background,
// exactly like the text links. A plain <img> would keep its own colors and be inverted.
// Keep the exact capitals in the file name: names are case sensitive once the site is online.
// The -webkit- properties are for Safari
const LOGO_MASK = "url(/logo_Eli.svg)";
const LOGO_STYLE: React.CSSProperties = {
  WebkitMaskImage: LOGO_MASK,
  maskImage: LOGO_MASK,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "left center",
  maskPosition: "left center",
  WebkitMaskSize: "contain",
  maskSize: "contain",
};

// "/a-propos/" and "/a-propos" are the same page
const normalize = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

export const FloatingNav = ({
  navItems,
  className,
  ariaLabel = "Navigation principale",
  hideOnScroll = true,
}: {
  navItems: NavItem[];
  className?: string;
  ariaLabel?: string;
  // true: the bar hides when scrolling down and comes back when scrolling up.
  // false: the bar always stays visible (used on project pages)
  hideOnScroll?: boolean;
}) => {
  const { scrollYProgress } = useScroll();
  const pathname = usePathname();

  // A link is "active" when it points to the page we are on.
  // Links with a # (sections of a page) are never active: the bar cannot know which section is on screen
  const isActive = (link: string) =>
    !link.includes("#") && normalize(link) === normalize(pathname ?? "");

  // Visible at first, so the nav shows in the hero section
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (!hideOnScroll || typeof current !== "number") return;
    const direction = current - (scrollYProgress.getPrevious() ?? 0);

    if (scrollYProgress.get() < 0.05) {
      setVisible(true);
    } else {
      // Scrolling up shows the nav, scrolling down hides it
      setVisible(direction < 0);
    }
  });

  // Two groups: the main links on the left, the "right" ones (contact) on the right
  const leftItems = navItems.filter((item) => item.side !== "right");
  const rightItems = navItems.filter((item) => item.side === "right");

  // The bar spans the full width but must not block clicks on the page behind it,
  // so only the link groups receive pointer events (and only while visible)
  const groupPointer = visible ? "pointer-events-auto" : "pointer-events-none";

  return (
    // mix-blend-difference MUST be on this fixed element itself: a blend mode on a child
    // would only blend with its own (transparent) parent and have no visible effect
    <motion.div
      initial={{ opacity: 1, y: -100 }}
      animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      // Keyboard users tabbing into a hidden nav must see it again
      onFocusCapture={() => setVisible(true)}
      style={{ pointerEvents: "none" }}
      className={cn(" col-start-1 fixed inset-x-0 top-0 z-[5000] text-white mix-blend-difference", className)}
    >
      <nav
        aria-label={ariaLabel}
        className="flex items-start  justify-between px-4 pt-3 md:px-7 md:pt-5"
      >
        <div className={cn("flex flex-wrap gap-x-4 md:gap-x-8", groupPointer)}>
          {/* Logo first, as a link to the home page, with a little more space before the links */}
          <Link
            href="/"
            aria-label="Accueil"
            className="mr-2 block py-1 transition-opacity duration-200 hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none md:mr-4"
          >
            {/* Decorative: the link already has its name through aria-label */}
            <span
              aria-hidden="true"
              className={cn("block bg-current", LOGO_SIZE)}
              style={LOGO_STYLE}
            />
          </Link>

          {leftItems.map((item) => (
            <NavLink
              key={item.link}
              href={item.link}
              label={item.name}
              active={isActive(item.link)}
            />
          ))}
        </div>

        {rightItems.length > 0 && (
          <div className={cn("flex flex-wrap gap-x-4 md:gap-x-8", groupPointer)}>
            {rightItems.map((item) => (
              <NavLink
                key={item.link}
                href={item.link}
                label={item.name}
                underline
                active={isActive(item.link)}
              />
            ))}
          </div>
        )}
      </nav>
    </motion.div>
  );
};