
// freemenu

"use client";
import React, { useState } from "react";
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
          {leftItems.map((item) => (
            <NavLink key={item.link} href={item.link} label={item.name} />
          ))}
        </div>

        {rightItems.length > 0 && (
          <div className={cn("flex flex-wrap gap-x-4 md:gap-x-8", groupPointer)}>
            {rightItems.map((item) => (
              <NavLink key={item.link} href={item.link} label={item.name} underline />
            ))}
          </div>
        )}
      </nav>
    </motion.div>
  );
};


// avec colonnes


// "use client";
// import React, { useState } from "react";
// import { motion, useScroll, useMotionValueEvent } from "framer-motion";
// import { cn } from "@/lib/utils";
// import NavLink from "../NavLink";

// export type NavItem = {
//   name: string;
//   link: string;
//   icon?: JSX.Element;
//   // "right" pushes the item to the right side of the bar, anything else stays on the left
//   side?: "left" | "right";
//   // Grid column where the item starts (1 to 12), only used from the xl breakpoint up.
//   // If omitted: left items take one column each (1, 2, 3...) and right items start on column 11
//   col?: number;
// };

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

//   const leftItems = navItems.filter((item) => item.side !== "right");
//   const rightItems = navItems.filter((item) => item.side === "right");

//   // The bar spans the full width but must not block clicks on the page behind it,
//   // so only the links receive pointer events (and only while visible)
//   const pointer = visible ? "pointer-events-auto" : "pointer-events-none";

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
//       className={cn("fixed inset-x-0 top-0 z-[5000] text-white mix-blend-difference", className)}
//     >
//       {/* Below xl: links flow in a row with a gap and wrap if needed (columns would be too narrow).
//           From xl up: the 12-column grid, with one link per column */}
//       <nav
//         aria-label={ariaLabel}
//         className="flex flex-wrap items-start gap-x-4 px-page pt-3 md:gap-x-8 md:pt-5 xl:grid xl:grid-cols-12 xl:gap-x-[var(--gutter)]"
//       >
//         {leftItems.map((item, i) => (
//           // Each item says on which column it starts. "2 / span 1" = start at column 2, take 1 column.
//           // The value goes through a CSS variable because Tailwind cannot build class names on the fly
//           <div
//             key={item.link}
//             className={cn("flex xl:[grid-column:var(--col)]", pointer)}
//             style={{ "--col": `${item.col ?? i + 1} / span 1` } as React.CSSProperties}
//           >
//             <NavLink href={item.link} label={item.name} />
//           </div>
//         ))}

//         {rightItems.map((item) => (
//           // Below xl ml-auto pushes it to the right; from xl up it sits on its own columns
//           <div
//             key={item.link}
//             className={cn("ml-auto flex xl:ml-0 xl:justify-end xl:[grid-column:var(--col)]", pointer)}
//             style={{ "--col": `${item.col ?? 11} / span 2` } as React.CSSProperties}
//           >
//             <NavLink href={item.link} label={item.name} underline />
//           </div>
//         ))}
//       </nav>
//     </motion.div>
//   );
// };