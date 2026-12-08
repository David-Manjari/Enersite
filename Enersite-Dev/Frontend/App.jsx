import TopBar from "./src/layout/TopBar";
import {Routes, Route} from "react-router-dom";

export default function App() {
    return (
    <>
   <TopBar role = "admin" />
   <main>
        <Routes>
            <Route path="/" element={<h2>SiteOverview</h2>}> </Route>
            <Route path ="/trends"  element={<h4>Trends</h4>}> </Route>
            <Route path ="/reports"  element={<h4>Reports</h4>}> </Route>
        </Routes> 
    </main>   
    </>
    )
}