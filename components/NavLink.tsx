// import Link from "next/link";
// import { cn } from "@/lib/utils";

// // A plain text link. It has no color of its own: it inherits the white from the nav,
// // and the nav's blend mode turns it into the opposite of whatever is behind it
// export default function NavLink({
//     href,
//     label,
//     underline = false,
// }: {
//     href: string;
//     label: string;
//     // Permanent underline (used for the contact link), other links only underline on hover
//     underline?: boolean;
// }) {
//     return (
//         <Link
//             href={href}
//             className={cn(
//                 "block py-1 text-sm font-bold tracking-wide underline-offset-4 hover:underline md:text-base",
//                 "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
//                 underline && "underline"
//             )}
//         >
//             {label}
//         </Link>
//     );
// }


import Link from "next/link";
import { cn } from "@/lib/utils";

// A plain text link with a "roll" on hover: the bold label slides up and out of the box
// while an italic serif copy slides in from below. The color comes from the parent nav
// (white + blend mode), so the link itself has no color
export default function NavLink({
    href,
    label,
    underline = false,
}: {
    href: string;
    label: string;
    // Permanent underline (used for the contact link)
    underline?: boolean;
}) {
    const decoration = underline ? "underline underline-offset-4" : "";
    // Both copies share the same timing so they move as one
    const roll = "transition-transform duration-200 ease-out motion-reduce:transition-none";

    return (
        <Link
            href={href}
            // overflow-hidden clips the label while it rolls out of the box
            className="group relative block overflow-hidden py-1 text-sm font-bold tracking-wide md:text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
            {/* Visible copy: leaves upwards on hover or keyboard focus */}
            <span
                className={cn(
                    "block",
                    decoration,
                    roll,
                    "group-hover:-translate-y-[150%] group-focus-visible:-translate-y-[150%]"
                )}
            >
                {label}
            </span>

            {/* Hidden copy: waits below the box, comes up on hover. Decorative, so hidden from screen readers.
                Swap font-serif for your own serif font if you have one */}
            <span
                aria-hidden="true"
                className={cn(
                    "absolute inset-x-0 top-1 block translate-y-[150%] font-serif font-normal italic",
                    decoration,
                    roll,
                    "group-hover:translate-y-0 group-focus-visible:translate-y-0"
                )}
            >
                {label}
            </span>
        </Link>
    );
}
