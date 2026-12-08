import useSite from "../context/SiteContext";

export default function SiteOverview() {
    const {site} = useSite();
    return <h1>{site.name} SiteOverview</h1>;
}