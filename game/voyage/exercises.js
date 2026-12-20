// Isolated practice decks have a fresh in-memory world for each connection.
export const exercises={
  pact:{title:'兩個人，一艘失聯船',sub:'承諾平分，還是扣下整批貨物？',goal:'打開近距雷達的邀請，再秘密分貨。你們都已受損，如果兩人都獨吞，就會一起爆炸。'},
  watch:{title:'月球的新主人',sub:'領主託付了航港，你還會信守承諾嗎？',goal:'到「星港 → 守港委託」接下邀約。精煉一次水冰，選擇領酬或背叛。對方有能力出資懸賞。'},
  raid:{title:'最後一個座位',sub:'先聯手破盾，再與隊友爭奪生還席位。',goal:'兩名電腦船長已在集結。加入後封艙迎戰，先看隊友的公開分工。破盾後只能有一人生還。'},
  ambush:{title:'停火是假消息',sub:'在富礦帶反擊、搶救船貨或逃離。',goal:'海盜已發出停火訊號。進入射程後請留意護盾、冷卻和對方火力。擊毀對方後要親自打撈，才能運回星港。'},
  convoy:{title:'黑盒的代價',sub:'護航可以保命，也可能引狼入室。',goal:'回收方舟黑盒，留意護航邀請。第 20 秒有脈衝，穩定後立刻送往火星。你也可以放棄護航，獨得報酬。'},
  finish:{title:'最後一次降落',sub:'和一艘電腦飛船競速，搶先把座標傳回。',goal:'在星圖選擇雲岬殖民地，啟航後對手會追上來。抵達後還要按「降落移居地」，只有第一人獲勝。'},
  mercy:{title:'他的錢，你的懸賞',sub:'救過他，他卻獨吞。賠償入帳後要原諒嗎？',goal:'你救過白鯨，他卻帶走整艙貨。現在他匯來 36 物資。打開對方的船長資料，可以原諒他，也可以用這筆錢懸賞他。'},
  ice:{title:'裂潮王',sub:'打破護盾後，記得跟隊友交換崗位。',goal:'兩位電腦船長在等你封艙。每次破盾後，剛才接盾或開炮的人都要換崗。'},
  brood:{title:'永夜母巢',sub:'四人破三層盾，支援不可少。',goal:'你與三名電腦船長合作。每輪都要有人接盾、炮擊和支援，團隊共有八格能源。'},
  whale:{title:'深淵巨鯨',sub:'配合七名電腦，供能多一格也會受傷。',goal:'守住供能上限，參考隊友的公開承諾。承諾可以反悔，實際數值要到回合結束才知道。'}
};
export const exerciseId=id=>typeof id==='string'&&Object.hasOwn(exercises,id)?id:'';
export const isBoss=id=>['raid','ice','brood','whale'].includes(id);
export const trainingPath=id=>'voyage/index.html?training='+id;
