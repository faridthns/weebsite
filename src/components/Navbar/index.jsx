import Link from "next/link"
import InputSearch from "./inputSearch"
import UserActionBtn from "./userActionBtn"

const Navbar = () => {
    return (
        <header className="bg-mine-secondary">
            <div className="flex md:flex-row flex-col justify-between md:items-center p-4 gap-2 text-white">
                <Link href="/" className="logo font-bold text-mine-primary text-2xl">WeebSite</Link>
                <InputSearch />
                <UserActionBtn />
            </div>
        </header>
    )
}

export default Navbar