import Link from "next/link";

export const LinkItem = ({ href, text }: { href: string, text: string }) => (
    <li className="mb-2">
        <Link className="text-blue-600 underline" href={href} target="_blank">{text}</Link>
    </li>
);
