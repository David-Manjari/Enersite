import {createContext, useContext, useState} from 'react'; 
// Replace lists once backend is ready with Api
const MOCK_SITE = [
  {id: 1, name:"Main Processing Plant", location:"Nakuru", status:"Active", timezone:"EAT"},
  {id: 2, name:"Cold Storage", location:"Nairobi", status:"Active", timezone:"EAT"},];

  const SiteContext = createContext(null);

  //Wraps the app in a context provider to provide the site data to all components
  export function SiteProvider({children}) {
    const [siteId, setSiteId] = useState(MOCK_SITE[0].id);
    const site = MOCK_SITE.find((s)=> s.id === siteId);
  
   return (
    <SiteContext.Provider value={{sites:MOCK_SITE, site, setSiteId}}>
      {children}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);