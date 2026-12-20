import '../voyage/model.js';
const runs=Number(process.argv[2]||120),base=64217;
const {sample,hotspot}=globalThis.FlightStudy;
for(const opts of [{},{income:24},{income:60},{calendar:false},{calendar:false,gap:0},{ships:50},{ships:2000},{boost:1},{boost:2},{days:2},{days:3},{gap:0},{gap:24},{goal:768},{spacing:4},{spacing:7},{loss:.1},{spacing:0},{store:1},{rift:false}]){
  console.log(JSON.stringify({opts,...sample(opts,runs,base)}));
}
for(const opts of [{pirates:.1},{pirates:.25},{pirates:.4},{pirates:.6},{share:.3},{share:.8}]){
  console.log(JSON.stringify({opts,...hotspot(opts)}));
}
