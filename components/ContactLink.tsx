import { FC, ElementType } from "react";

interface ContactLinkProps {
    href: string;
    icon: ElementType;
    text: string;
}

export const ContactLink: FC<ContactLinkProps> = ({ href, icon: IconComponent, text }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center hover:text-blue-600 transition-colors"
        >
            <IconComponent className="w-5 h-5 mr-1.5" />
            {text}
        </a>
    );
};
