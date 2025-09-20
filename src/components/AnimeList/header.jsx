"use client"

import Link from "next/link";
import { CaretDoubleRight } from "@phosphor-icons/react";

const Header = ({ title, linkHref, linkTitle }) => {
    return (
        <div className="p-4 flex justify-between items-center text-mine-primary">
            <h1 className="text-2xl font-bold">{title}</h1>
            {linkHref && linkTitle ? 
                <Link href={linkHref} className="md:text-xl text-sm underline hover:text-mine-accent transition-all flex items-center">{linkTitle}<CaretDoubleRight size={32} /></Link>
                : null
            }
            
        </div>
    )
}

export default Header;