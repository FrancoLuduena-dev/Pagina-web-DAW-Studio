import Link from "next/link";
import { House, Contact, Folder, User } from "lucide-react";

export default function Navbar() {
    return (
        <header >

            <nav className="navbar">

                <div className="navLeft">
                    <Link href="/">
                        <House size={16} />
                        Inicio
                    </Link>
                    <Link href="/">
                        <Contact size={16} />
                        Contacto
                    </Link>
                </div>

                <div className="navRight">
                    <Link href="/">
                        <Folder size={16} />
                        Proyectos
                    </Link>

                    <Link href="/">
                        <User size={16} />
                        Perfil
                    </Link>
                    <Link href="/register">
                        <User size={16} />
                        Registrar
                    </Link>
                </div>


            </nav>

        </header>
    )
}
