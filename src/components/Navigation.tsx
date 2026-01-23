import { FloatingDock } from "./ui/floating-dock";
import { IconHome, IconFolder, IconMail } from "@tabler/icons-react";

export function Navigation() {
    const items = [
        { title: "Home", icon: <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#home" },
        { title: "Projects", icon: <IconFolder className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#projects" },
        { title: "Tech Stack", icon: <IconFolder className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#tech-stack" },
        { title: "Contact", icon: <IconMail className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#contact" },
    ];

    return (
        <FloatingDock
            items={items}
        />
    );
}
