import useState from "react";
import { useSite } from "../context/SiteContext";

export default function SiteSelector() {
    const {sites,site, setSiteId} = useSite();

    return (
        <select value={site.id} onChange={(e) => setSiteId(Number(e.target.value))}>
            {sites.map((s.) => (
                <option key ={s.id} value={s.id}>{s.name}</option>
            ))}
        </select>
    );
}