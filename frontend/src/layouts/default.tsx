import { Navbar } from "@/components/navbar";
import { useLocation } from "react-router-dom";


export default function DefaultLayout({ children }: {
    children: React.ReactNode;
}) {
    const location = useLocation();
    return (
        <div className="relative flex flex-col min-h-screen">
            {(location.pathname !== '/profile' && location.pathname !== '/create-property') && <Navbar />}
            <main className="container mx-auto max-w-6xl  flex-grow items-center justify-center">
                {children}
            </main>
        </div>
    );
}