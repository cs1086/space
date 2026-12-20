// Negative IDs live only within a single encounter. These ships cannot enter
// the captain registry, own land, post or collect a bounty, or earn a kill.
const names=['灰羽','赤狐','獵戶','南十字','巡隼','石竹','信天翁'];
export const escortName=id=>id<0&&id>=-names.length?'電腦·'+names[-1-id]:'';
export const crewSize=team=>Math.max(team.length,Math.min(8,...team.map(q=>q.fill||0)));
export const seats=team=>team.map(q=>q.id+':'+(q.fill||0)).join('/');
export const choices=[0,2,3,4,5,6,7,8];
export const assistedPrize=32;
export const fullPrize=60;
