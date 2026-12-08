import SiteSelector from "./SiteSelector";
import MainNav from "./MainNav"; 

export default function TopBar() {
    return(
        <header className="top-bar">
            <strong>Enersite</strong>
            <MainNav role = {role} />
            <SiteSelector />
        </header>
    );
    }