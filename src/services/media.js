const API_BASE=(import.meta.env.VITE_API_BASE_URL||"").replace(/\/$/,"");
async function request(path,options={}){
  const response=await fetch(API_BASE+"/api/media"+path,{
    ...options,
    headers:{"Content-Type":"application/json",...(options.headers||{})},
    credentials:"include"
  });
  const payload=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(payload.error||"Service films et séries indisponible.");
  return payload;
}
const query=params=>{
  const value=new URLSearchParams();
  Object.entries(params||{}).forEach(([key,item])=>{
    if(item!==undefined&&item!==null&&item!=="")value.set(key,String(item));
  });
  return value.toString();
};
// API contract client for the future films/series backend.
// Media endpoints are intentionally not called by the current UI until the backend exists.
export const mediaCatalog={
  list:(params={})=>request("/catalog?"+query(params)),
  detail:id=>request("/titles/"+encodeURIComponent(id)),
  seasons:id=>request("/titles/"+encodeURIComponent(id)+"/seasons"),
  episodes:(id,season)=>request("/titles/"+encodeURIComponent(id)+"/seasons/"+encodeURIComponent(season)+"/episodes"),
  playback:id=>request("/titles/"+encodeURIComponent(id)+"/playback"),
  progress:(id,positionSeconds,durationSeconds)=>request("/progress/"+encodeURIComponent(id),{
    method:"PUT",body:JSON.stringify({positionSeconds,durationSeconds})
  }),
  favorites:()=>request("/me/favorites"),
  addFavorite:id=>request("/me/favorites/"+encodeURIComponent(id),{method:"PUT"}),
  removeFavorite:id=>request("/me/favorites/"+encodeURIComponent(id),{method:"DELETE"}),
  downloads:()=>request("/me/downloads"),
};
