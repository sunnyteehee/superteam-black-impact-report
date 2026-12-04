import source from './founder-geography-data.json' with {type:'json'};

// The supplied sheet covers the 37-company cohort, not every later directory entry.
const aliases={USA:'US',SG:'Singapore'};
const counts=new Map();
for(const team of source.teams){
  const locations=new Set(team.country.split('/').map(value=>value.trim()).map(value=>aliases[value]||value));
  for(const location of locations)counts.set(location,(counts.get(location)||0)+1);
}

export const founderLocations=[...counts].map(([name,teams])=>({name,teams})).sort((a,b)=>b.teams-a.teams||a.name.localeCompare(b.name));
export const founderLocationCount=founderLocations.length;
export const founderTeamCount=source.teams.length;
