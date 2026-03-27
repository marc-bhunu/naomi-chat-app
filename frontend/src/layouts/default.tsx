import { Navbar } from "@/components/navbar";
import { useLocation } from "react-router-dom";

export default function DefaultLayout({
    children,
    contentClassName,
    navbarMaxWidth,
    navbarWrapperClassName,
}: {
    children: React.ReactNode;
    contentClassName?: string;
    navbarMaxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
    navbarWrapperClassName?: string;
}) {
    const location = useLocation();
    const mainClassName = contentClassName
        ? `mx-auto w-full flex-grow ${contentClassName}`
        : "container mx-auto max-w-6xl flex-grow items-center justify-center";

    return (
        <div className="relative flex flex-col min-h-screen">
            {(location.pathname !== '/profile' && location.pathname !== '/create-property') && (
                <Navbar
                    maxWidth={navbarMaxWidth}
                    wrapperClassName={navbarWrapperClassName}
                />
            )}
            <main className={mainClassName}>
                {children}
            </main>
        </div>
    );
}
