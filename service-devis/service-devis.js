
const $=id=>document.getElementById(id);
const libraries={};
function loadLibrary(name){
 return libraries[name]||=(async()=>{
  const script=document.createElement("script");
  script.src="./vendor/"+name+".min.js";
  await new Promise((resolve,reject)=>{
   script.onload=resolve;
   script.onerror=()=>reject(new Error("组件加载失败，请检查网络后重试。"));
   document.head.appendChild(script);
  });
 })().catch(error=>{delete libraries[name];throw error});
}

const SERVICE_CATALOG={"ams":[{"sku":"CLS120-AMS-2Year","models":["CLS120"]},{"sku":"CLS120-AMS-3Year","models":["CLS120"]},{"sku":"CLS120-AMS-1Year","models":["CLS120"]},{"sku":"CMKit-121-AMS-2Year","models":["CMKit-121"]},{"sku":"MTouch E2-AMS-3Year","models":["MTouch E2"]},{"sku":"RoomSensor Pro-AMS-3Year","models":["RoomSensor Pro"]},{"sku":"MB65Pro-A02-AMS-2Year","models":["MB65Pro-A02"]},{"sku":"ZVC S40-C5U-000-AMS-2Year","models":["ZVC S40-C5U-000"]},{"sku":"MCore-OPS-G2-AMS-1Year","models":["MCore-OPS-G2"]},{"sku":"MB86Pro-A02-AMS-2Year","models":["MB86Pro-A02"]},{"sku":"MB75Pro-AMS-1Year","models":["MB75Pro"]},{"sku":"UVC85-BYOD-200-AMS-2Year","models":["UVC85-BYOD-200"]},{"sku":"A50-031-AMS-1Year","models":["A50-031"]},{"sku":"Mshare E2-AMS-1Year","models":["Mshare E2"]},{"sku":"MCoreKit-C5U-MS-AMS-1Year","models":["MCoreKit-C5U-MS"]},{"sku":"MCore-OPS-T-AMS-2Year","models":["MCore-OPS-T"]},{"sku":"UVC30 Room-AMS-2Year","models":["UVC30 Room"]},{"sku":"CM20-AMS-3Year","models":["CM20"]},{"sku":"A40-031-AMS-1Year","models":["A40-031"]},{"sku":"A50-010-AMS-2Year","models":["A50-010"]},{"sku":"AVHub-AMS-1Year","models":["AVHub"]},{"sku":"VCM35-AMS-1Year","models":["VCM35"]},{"sku":"ZVC S40-C5U-000-AMS-3Year","models":["ZVC S40-C5U-000"]},{"sku":"MB-12X Pro-AMS-1Year","models":["MB-12X Pro"]},{"sku":"M500-0010-AMS-1Year","models":["M500-0010"]},{"sku":"MB75Pro-AMS-2Year","models":["MB75Pro"]},{"sku":"RoomSensor-AMS-1Year","models":["RoomSensor"]},{"sku":"PA20-AMS-3Year","models":["PA20"]},{"sku":"CPE40-AMS-3Year","models":["CPE40"]},{"sku":"MCore-OPS-G2-AMS-3Year","models":["MCore-OPS-G2"]},{"sku":"A30-020-AMS-1Year","models":["A30-020"]},{"sku":"MVC S40-C5U-000-AMS-1Year","models":["MVC S40-C5U-000"]},{"sku":"MVC S80-C5U-000-AMS-2Year","models":["MVC S80-C5U-000"]},{"sku":"UVC40 E2-AMS-3Year","models":["UVC40 E2"]},{"sku":"MCore Lite-MS-AMS-1Year","models":["MCore Lite-MS"]},{"sku":"MB65Pro-AMS-3Year","models":["MB65Pro"]},{"sku":"M500-0010-AMS-2Year","models":["M500-0010"]},{"sku":"MB-FS-Lift-AMS-2Year","models":["MB-FS-Lift"]},{"sku":"MCore4-MS-AMS-2Year","models":["MCore4-MS"]},{"sku":"CM50Kit-P100-AMS-2Year","models":["CM50Kit-P100"]},{"sku":"MB65Pro-AMS-1Year","models":["MB65Pro"]},{"sku":"UVC30 ContentCamKit-AMS-3Year","models":["UVC30 ContentCamKit"]},{"sku":"A50-031-AMS-3Year","models":["A50-031"]},{"sku":"MB65Pro-A02-AMS-1Year","models":["MB65Pro-A02"]},{"sku":"ZVC S80-C5U-000-AMS-1Year","models":["ZVC S80-C5U-000"]},{"sku":"ZVC S80-C5U-000-AMS-2Year","models":["ZVC S80-C5U-000"]},{"sku":"MD55-AMS-2Year","models":["MD55"]},{"sku":"MTower-AMS-2Year","models":["MTower"]},{"sku":"A30-010-AMS-1Year","models":["A30-010"]},{"sku":"MB86Pro-A02-AMS-1Year","models":["MB86Pro-A02"]},{"sku":"MB75C-EDLA-AMS-1Year","models":["MB75C-EDLA"]},{"sku":"MTouch Plus-AMS-1Year","models":["MTouch Plus"]},{"sku":"CM20-AMS-1Year","models":["CM20"]},{"sku":"UVC86 Black-AMS-1Year","models":["UVC86 Black"]},{"sku":"RoomCast E2-AMS-2Year","models":["RoomCast E2"]},{"sku":"MVC S80-C5U-000-AMS-1Year","models":["MVC S80-C5U-000"]},{"sku":"MB-6X Pro-AMS-2Year","models":["MB-6X Pro"]},{"sku":"MB75C-EDLA-AMS-3Year","models":["MB75C-EDLA"]},{"sku":"MB75Pro-A02-AMS-3Year","models":["MB75Pro-A02"]},{"sku":"RoomPanel E2-AMS-2Year","models":["RoomPanel E2"]},{"sku":"MD65-AMS-2Year","models":["MD65"]},{"sku":"MVC S98-C5U-004-AMS-3Year","models":["MVC S98-C5U-004"]},{"sku":"SmartVision 80-AMS-2Year","models":["SmartVision 80"]},{"sku":"MB65C-A02-AMS-1Year","models":["MB65C-A02"]},{"sku":"MCore-OPS-G2-AMS-2Year","models":["MCore-OPS-G2"]},{"sku":"MCore-OPS-G2T-AMS-3Year","models":["MCore-OPS-G2T"]},{"sku":"RoomPanel E2-AMS-3Year","models":["RoomPanel E2"]},{"sku":"MTouch Plus-MB-AMS-3Year","models":["MTouch Plus-MB"]},{"sku":"MD86-AMS-1Year","models":["MD86"]},{"sku":"M500Pro-0010-AMS-3Year","models":["M500Pro-0010"]},{"sku":"MCore4-ZR-AMS-3Year","models":["MCore4-ZR"]},{"sku":"MCore4-ZR-AMS-1Year","models":["MCore4-ZR"]},{"sku":"MB86Pro-A02-AMS-3Year","models":["MB86Pro-A02"]},{"sku":"PA20-AMS-2Year","models":["PA20"]},{"sku":"A25-031-AMS-3Year","models":["A25-031"]},{"sku":"A30-010-AMS-2Year","models":["A30-010"]},{"sku":"A24-AMS-2Year","models":["A24"]},{"sku":"MSpeaker Pro-AMS-3Year","models":["MSpeaker Pro"]},{"sku":"MB-Remote-AMS-3Year","models":["MB-Remote"]},{"sku":"SmartVision 60-AMS-3Year","models":["SmartVision 60"]},{"sku":"UVC85-BYOD-200-AMS-3Year","models":["UVC85-BYOD-200"]},{"sku":"A30-020-AMS-2Year","models":["A30-020"]},{"sku":"MTouch Plus-MB-AMS-1Year","models":["MTouch Plus-MB"]},{"sku":"MCoreKit-C4U-MS-AMS-2Year","models":["MCoreKit-C4U-MS"]},{"sku":"CPE40-AMS-2Year","models":["CPE40"]},{"sku":"A30-010-AMS-3Year","models":["A30-010"]},{"sku":"MTouch E2-AMS-1Year","models":["MTouch E2"]},{"sku":"MCore-OPS-T-AMS-1Year","models":["MCore-OPS-T"]},{"sku":"RoomSensor Pro-AMS-1Year","models":["RoomSensor Pro"]},{"sku":"MCore-OPS-AMS-2Year","models":["MCore-OPS"]},{"sku":"VCM36-W Package-AMS-3Year","models":["VCM36-W Package"]},{"sku":"M500Pro-0010-AMS-1Year","models":["M500Pro-0010"]},{"sku":"UVC86 Black-AMS-2Year","models":["UVC86 Black"]},{"sku":"CPE40-AMS-1Year","models":["CPE40"]},{"sku":"A25-031-AMS-2Year","models":["A25-031"]},{"sku":"CS10-AMS-3Year","models":["CS10"]},{"sku":"M500-0010-AMS-3Year","models":["M500-0010"]},{"sku":"VCH51 Package-AMS-2Year","models":["VCH51 Package"]},{"sku":"ZVC S98-C5U-004-AMS-1Year","models":["ZVC S98-C5U-004"]},{"sku":"A50-010-AMS-3Year","models":["A50-010"]},{"sku":"MVC-BYOD-Extender-AMS-3Year","models":["MVC-BYOD-Extender"]},{"sku":"VCM36-W Package-AMS-1Year","models":["VCM36-W Package"]},{"sku":"MCore-OPS-i7-AMS-2Year","models":["MCore-OPS-i7"]},{"sku":"RoomPanel Plus E2-AMS-3Year","models":["RoomPanel Plus E2"]},{"sku":"MVC S98-C5U-004-AMS-2Year","models":["MVC S98-C5U-004"]},{"sku":"ZVC S98-C5U-004-AMS-2Year","models":["ZVC S98-C5U-004"]},{"sku":"SmartVision 40-AMS-1Year","models":["SmartVision 40"]},{"sku":"RoomPanel Plus E2-AMS-1Year","models":["RoomPanel Plus E2"]},{"sku":"VCM35-AMS-3Year","models":["VCM35"]},{"sku":"ZVC S80-C5U-000-AMS-3Year","models":["ZVC S80-C5U-000"]},{"sku":"A50-010-AMS-1Year","models":["A50-010"]},{"sku":"SmartVision 60-AMS-1Year","models":["SmartVision 60"]},{"sku":"Mshare E2-AMS-2Year","models":["Mshare E2"]},{"sku":"RoomPanel Plus E2-AMS-2Year","models":["RoomPanel Plus E2"]},{"sku":"MB65C-A02-AMS-3Year","models":["MB65C-A02"]},{"sku":"MCore4-MS-AMS-1Year","models":["MCore4-MS"]},{"sku":"PA20-AMS-1Year","models":["PA20"]},{"sku":"MCore4-ZR-AMS-2Year","models":["MCore4-ZR"]},{"sku":"MCore-OPS-G2T-AMS-1Year","models":["MCore-OPS-G2T"]},{"sku":"ZVC S98-C5U-004-AMS-3Year","models":["ZVC S98-C5U-004"]},{"sku":"RoomPanel E2-AMS-1Year","models":["RoomPanel E2"]},{"sku":"A30-020-AMS-3Year","models":["A30-020"]},{"sku":"UVC85-AMS-3Year","models":["UVC85"]},{"sku":"SmartVision 40-AMS-3Year","models":["SmartVision 40"]},{"sku":"MB86Pro-AMS-3Year","models":["MB86Pro"]},{"sku":"CMKit-121-AMS-3Year","models":["CMKit-121"]},{"sku":"MVC S40-C5U-000-AMS-3Year","models":["MVC S40-C5U-000"]},{"sku":"MCoreKit-C5U-ZR-AMS-2Year","models":["MCoreKit-C5U-ZR"]},{"sku":"MTouch E2-AMS-2Year","models":["MTouch E2"]},{"sku":"MVC S90-C5U-004-AMS-1Year","models":["MVC S90-C5U-004"]},{"sku":"MTouch Plus-AMS-3Year","models":["MTouch Plus"]},{"sku":"MCoreKit-C5U-ZR-AMS-3Year","models":["MCoreKit-C5U-ZR"]},{"sku":"SmartVision 80-AMS-1Year","models":["SmartVision 80"]},{"sku":"MCoreKit-C5U-ZR-AMS-1Year","models":["MCoreKit-C5U-ZR"]},{"sku":"MB65C-EDLA-AMS-1Year","models":["MB65C-EDLA"]},{"sku":"VCR11-AMS-3Year","models":["VCR11"]},{"sku":"MCore-OPS-T-AMS-3Year","models":["MCore-OPS-T"]},{"sku":"CTP25-AMS-1Year","models":["CTP25"]},{"sku":"RoomCast E2-AMS-1Year","models":["RoomCast E2"]},{"sku":"A25-010-AMS-1Year","models":["A25-010"]},{"sku":"MTower-AMS-3Year","models":["MTower"]},{"sku":"VCH51 Package-AMS-3Year","models":["VCH51 Package"]},{"sku":"MB86Pro-AMS-2Year","models":["MB86Pro"]},{"sku":"MCore Lite-MS-AMS-2Year","models":["MCore Lite-MS"]},{"sku":"AVHub-AMS-3Year","models":["AVHub"]},{"sku":"CTP25-AMS-3Year","models":["CTP25"]},{"sku":"VCM35-AMS-2Year","models":["VCM35"]},{"sku":"CP50-AMS-3Year","models":["CP50"]},{"sku":"A40-031-AMS-3Year","models":["A40-031"]},{"sku":"MCoreKit-C5U-MS-AMS-3Year","models":["MCoreKit-C5U-MS"]},{"sku":"YPS20-AMS-1Year","models":["YPS20"]},{"sku":"CM20-AMS-2Year","models":["CM20"]},{"sku":"MVC S80-C5U-000-AMS-3Year","models":["MVC S80-C5U-000"]},{"sku":"AP08-AMS-1Year","models":["AP08"]},{"sku":"UVC40 E2-AMS-1Year","models":["UVC40 E2"]},{"sku":"ZVC S40-C5U-000-AMS-1Year","models":["ZVC S40-C5U-000"]},{"sku":"CTP18-STD-AMS-2Year","models":["CTP18-STD"]},{"sku":"MB86Pro-AMS-1Year","models":["MB86Pro"]},{"sku":"MCore-OPS-i7-AMS-3Year","models":["MCore-OPS-i7"]},{"sku":"A40-031-AMS-2Year","models":["A40-031"]},{"sku":"CM50-AMS-1Year","models":["CM50"]},{"sku":"WPP30-AMS-2Year","models":["WPP30"]},{"sku":"RoomSensor-AMS-2Year","models":["RoomSensor"]},{"sku":"RoomSensor Pro-AMS-2Year","models":["RoomSensor Pro"]},{"sku":"A25-010-AMS-2Year","models":["A25-010"]},{"sku":"VCH51 Package-AMS-1Year","models":["VCH51 Package"]},{"sku":"AVHub-AMS-2Year","models":["AVHub"]},{"sku":"MB-6X Pro-AMS-3Year","models":["MB-6X Pro"]},{"sku":"ZVC S90-C5U-004-AMS-1Year","models":["ZVC S90-C5U-004"]},{"sku":"A50-031-AMS-2Year","models":["A50-031"]},{"sku":"MVC S40-C5U-000-AMS-2Year","models":["MVC S40-C5U-000"]},{"sku":"UVC34-AMS-1Year","models":["UVC34"]},{"sku":"A25-031-AMS-1Year","models":["A25-031"]},{"sku":"MCoreKit-C5U-MS-AMS-2Year","models":["MCoreKit-C5U-MS"]},{"sku":"MShare-AMS-2Year","models":["MShare"]},{"sku":"VCM36-W Package-AMS-2Year","models":["VCM36-W Package"]},{"sku":"UVC60-AMS-3Year","models":["UVC60"]},{"sku":"WPP30-AMS-1Year","models":["WPP30"]},{"sku":"MB-6X Pro-AMS-1Year","models":["MB-6X Pro"]},{"sku":"CTP18-STD-AMS-1Year","models":["CTP18-STD"]},{"sku":"CM50-AMS-3Year","models":["CM50"]},{"sku":"MB75Pro-A02-AMS-1Year","models":["MB75Pro-A02"]},{"sku":"MB75Pro-A02-AMS-2Year","models":["MB75Pro-A02"]},{"sku":"MCore-OPS-i7-AMS-1Year","models":["MCore-OPS-i7"]},{"sku":"MCore4-MS-AMS-3Year","models":["MCore4-MS"]},{"sku":"MB75Pro-AMS-3Year","models":["MB75Pro"]},{"sku":"MB65Pro-A02-AMS-3Year","models":["MB65Pro-A02"]},{"sku":"MVC S98-C5U-004-AMS-1Year","models":["MVC S98-C5U-004"]},{"sku":"MB65Pro-AMS-2Year","models":["MB65Pro"]},{"sku":"MCoreKit-C4U-MS-AMS-3Year","models":["MCoreKit-C4U-MS"]},{"sku":"CM50Kit-P100-AMS-1Year","models":["CM50Kit-P100"]},{"sku":"SmartVision 80-AMS-3Year","models":["SmartVision 80"]},{"sku":"CP50-AMS-2Year","models":["CP50"]},{"sku":"MCore-OPS-G2T-AMS-2Year","models":["MCore-OPS-G2T"]},{"sku":"MShare-AMS-1Year","models":["MShare"]},{"sku":"CTP25-AMS-2Year","models":["CTP25"]},{"sku":"A25-010-AMS-3Year","models":["A25-010"]},{"sku":"MB65C-A02-AMS-2Year","models":["MB65C-A02"]},{"sku":"UVC40 E2-AMS-2Year","models":["UVC40 E2"]},{"sku":"CMKit-121-AMS-1Year","models":["CMKit-121"]},{"sku":"MTower-AMS-1Year","models":["MTower"]},{"sku":"MVC S50-C5U-000-AMS-2Year","models":["MVC S50-C5U-000"]},{"sku":"MVC S50-C5U-000-AMS-3Year","models":["MVC S50-C5U-000"]},{"sku":"MVC S50-C5U-000-AMS-1Year","models":["MVC S50-C5U-000"]},{"sku":"ZVC S50-C5U-000-AMS-1Year","models":["ZVC S50-C5U-000"]},{"sku":"ZVC S50-C5U-000-AMS-3Year","models":["ZVC S50-C5U-000"]},{"sku":"ZVC S50-C5U-000-AMS-2Year","models":["ZVC S50-C5U-000"]},{"sku":"ZVC S90-C5U-004-AMS-3Year","models":["ZVC S90-C5U-004"]},{"sku":"ZVC S90-C5U-004-AMS-2Year","models":["ZVC S90-C5U-004"]},{"sku":"UVC86-AMS-2Year","models":["UVC86"]},{"sku":"UVC86-AMS-3Year","models":["UVC86"]},{"sku":"UVC86-AMS-1Year","models":["UVC86"]},{"sku":"MCore Lite-MS-AMS-3Year","models":["MCore Lite-MS"]},{"sku":"UVC60-AMS-2Year","models":["UVC60"]},{"sku":"UVC60-AMS-1Year","models":["UVC60"]},{"sku":"MTouch Plus-AMS-2Year","models":["MTouch Plus"]},{"sku":"UVC86 Black-AMS-3Year","models":["UVC86 Black"]},{"sku":"UVC34-AMS-2Year","models":["UVC34"]},{"sku":"UVC34-AMS-3Year","models":["UVC34"]},{"sku":"MShare-AMS-3Year","models":["MShare"]},{"sku":"SmartVision 40-AMS-2Year","models":["SmartVision 40"]},{"sku":"UVC85-AMS-2Year","models":["UVC85"]},{"sku":"UVC85-AMS-1Year","models":["UVC85"]},{"sku":"MCoreKit-C0-MS-AMS-1Year","models":["MCoreKit-C0-MS"]},{"sku":"MCoreKit-C0-MS-AMS-2Year","models":["MCoreKit-C0-MS"]},{"sku":"MCoreKit-C0-MS-AMS-3Year","models":["MCoreKit-C0-MS"]},{"sku":"CS10-D-AMS-3Year","models":["CS10-D"]},{"sku":"CS10-D-AMS-2Year","models":["CS10-D"]},{"sku":"CS10-D-AMS-1Year","models":["CS10-D"]},{"sku":"MSpeaker Pro-AMS-1Year","models":["MSpeaker Pro"]},{"sku":"MSpeaker Pro-AMS-2Year","models":["MSpeaker Pro"]},{"sku":"Mshare E2-AMS-3Year","models":["Mshare E2"]},{"sku":"UVC30 Room-AMS-1Year","models":["UVC30 Room"]},{"sku":"UVC30 Room-AMS-3Year","models":["UVC30 Room"]},{"sku":"UVC30 ContentCamKit-AMS-2Year","models":["UVC30 ContentCamKit"]},{"sku":"UVC30 ContentCamKit-AMS-1Year","models":["UVC30 ContentCamKit"]},{"sku":"A40-010-AMS-2Year","models":["A40-010"]},{"sku":"A40-010-AMS-3Year","models":["A40-010"]},{"sku":"A40-010-AMS-1Year","models":["A40-010"]},{"sku":"A25-BYOM-AMS-1Year","models":["A25-BYOM"]},{"sku":"A25-BYOM-AMS-3Year","models":["A25-BYOM"]},{"sku":"A25-BYOM-AMS-2Year","models":["A25-BYOM"]},{"sku":"MCoreKit-C4U-MS-AMS-1Year","models":["MCoreKit-C4U-MS"]},{"sku":"CM50Kit-P100-AMS-3Year","models":["CM50Kit-P100"]},{"sku":"UVC86 E2-AMS-3Year","models":["UVC86 E2"]},{"sku":"UVC86 E2-AMS-2Year","models":["UVC86 E2"]},{"sku":"UVC86 E2-AMS-1Year","models":["UVC86 E2"]},{"sku":"CM50Kit-B121-AMS-1Year","models":["CM50Kit-B121"]},{"sku":"CM50Kit-B121-AMS-2Year","models":["CM50Kit-B121"]},{"sku":"CM50Kit-B121-AMS-3Year","models":["CM50Kit-B121"]},{"sku":"MB75C-EDLA-AMS-2Year","models":["MB75C-EDLA"]},{"sku":"MB65C-EDLA-AMS-3Year","models":["MB65C-EDLA"]},{"sku":"MB65C-EDLA-AMS-2Year","models":["MB65C-EDLA"]},{"sku":"VCM36-W Pro Package-AMS-1Year","models":["VCM36-W Pro Package"]},{"sku":"VCM36-W Pro Package-AMS-3Year","models":["VCM36-W Pro Package"]},{"sku":"VCM36-W Pro Package-AMS-2Year","models":["VCM36-W Pro Package"]},{"sku":"MSketch-AMS-1Year","models":["MSketch"]},{"sku":"MSketch-AMS-3Year","models":["MSketch"]},{"sku":"MSketch-AMS-2Year","models":["MSketch"]},{"sku":"RCH240-AMS-2Year","models":["RCH240"]},{"sku":"RCH240-AMS-1Year","models":["RCH240"]},{"sku":"RCH240-AMS-3Year","models":["RCH240"]},{"sku":"VCH51 Pro Package-AMS-1Year","models":["VCH51 Pro Package"]},{"sku":"VCH51 Pro Package-AMS-2Year","models":["VCH51 Pro Package"]},{"sku":"VCH51 Pro Package-AMS-3Year","models":["VCH51 Pro Package"]},{"sku":"RoomCast E2-AMS-3Year","models":["RoomCast E2"]},{"sku":"AVBridge-AMS-3Year","models":["AVBridge"]},{"sku":"AVBridge-AMS-1Year","models":["AVBridge"]},{"sku":"AVBridge-AMS-2Year","models":["AVBridge"]},{"sku":"RCH80-AMS-3Year","models":["RCH80"]},{"sku":"RCH80-AMS-2Year","models":["RCH80"]},{"sku":"RCH80-AMS-1Year","models":["RCH80"]},{"sku":"MVC S90-C5U-004-AMS-2Year","models":["MVC S90-C5U-004"]},{"sku":"MVC S90-C5U-004-AMS-3Year","models":["MVC S90-C5U-004"]},{"sku":"VCM35 Pro-AMS-2Year","models":["VCM35 Pro"]},{"sku":"VCM35 Pro-AMS-3Year","models":["VCM35 Pro"]},{"sku":"VCM35 Pro-AMS-1Year","models":["VCM35 Pro"]},{"sku":"VCR11-AMS-1Year","models":["VCR11"]},{"sku":"VCR11-AMS-2Year","models":["VCR11"]},{"sku":"CS10-AMS-2Year","models":["CS10"]},{"sku":"CS10-AMS-1Year","models":["CS10"]},{"sku":"MTouch Plus-Ex Package-AMS-2Year","models":["MTouch Plus-Ex Package"]},{"sku":"MTouch Plus-Ex Package-AMS-1Year","models":["MTouch Plus-Ex Package"]},{"sku":"MTouch Plus-Ex Package-AMS-3Year","models":["MTouch Plus-Ex Package"]},{"sku":"AP08-AMS-3Year","models":["AP08"]},{"sku":"AP08-AMS-2Year","models":["AP08"]},{"sku":"CM50-AMS-2Year","models":["CM50"]},{"sku":"MCore-OPS-AMS-3Year","models":["MCore-OPS"]},{"sku":"MCore-OPS-AMS-1Year","models":["MCore-OPS"]},{"sku":"CTP18-STD-AMS-3Year","models":["CTP18-STD"]},{"sku":"MD55-AMS-1Year","models":["MD55"]},{"sku":"UVC40E2-EXT-001-AMS-3Year","models":["UVC40E2-EXT-001"]},{"sku":"UVC40E2-EXT-001-AMS-2Year","models":["UVC40E2-EXT-001"]},{"sku":"UVC40E2-EXT-001-AMS-1Year","models":["UVC40E2-EXT-001"]},{"sku":"A24-AMS-3Year","models":["A24"]},{"sku":"A24-AMS-1Year","models":["A24"]},{"sku":"EN300-AMS-1Year","models":["EN300"]},{"sku":"EN300-AMS-2Year","models":["EN300"]},{"sku":"EN300-AMS-3Year","models":["EN300"]},{"sku":"YPS20-AMS-2Year","models":["YPS20"]},{"sku":"YPS20-AMS-3Year","models":["YPS20"]},{"sku":"CT200-AMS-1Year","models":["CT200"]},{"sku":"CT200-AMS-3Year","models":["CT200"]},{"sku":"CT200-AMS-2Year","models":["CT200"]},{"sku":"RCH40 E2-AMS-1Year","models":["RCH40 E2"]},{"sku":"RCH40 E2-AMS-2Year","models":["RCH40 E2"]},{"sku":"RCH40 E2-AMS-3Year","models":["RCH40 E2"]},{"sku":"UVC85-BYOD-200-AMS-1Year","models":["UVC85-BYOD-200"]},{"sku":"MVC860-C5U-000-AMS-2Year","models":["MVC860-C5U-000"]},{"sku":"MVC860-C5U-000-AMS-1Year","models":["MVC860-C5U-000"]},{"sku":"MVC860-C5U-000-AMS-3Year","models":["MVC860-C5U-000"]},{"sku":"SmartVision 60-AMS-2Year","models":["SmartVision 60"]},{"sku":"MB-12X Pro-AMS-3Year","models":["MB-12X Pro"]},{"sku":"MB-12X Pro-AMS-2Year","models":["MB-12X Pro"]},{"sku":"WPP30-AMS-3Year","models":["WPP30"]},{"sku":"MVC-BYOD-Extender-AMS-2Year","models":["MVC-BYOD-Extender"]},{"sku":"MVC-BYOD-Extender-AMS-1Year","models":["MVC-BYOD-Extender"]},{"sku":"RoomSensor-AMS-3Year","models":["RoomSensor"]},{"sku":"CT300-AMS-1Year","models":["CT300"]},{"sku":"CT300-AMS-2Year","models":["CT300"]},{"sku":"CT300-AMS-3Year","models":["CT300"]},{"sku":"DE300-AMS-3Year","models":["DE300"]},{"sku":"DE300-AMS-1Year","models":["DE300"]},{"sku":"DE300-AMS-2Year","models":["DE300"]},{"sku":"M500Pro-0010-AMS-2Year","models":["M500Pro-0010"]},{"sku":"A10-010-AMS-2Year","models":["A10-010"]},{"sku":"A10-010-AMS-3Year","models":["A10-010"]},{"sku":"A10-010-AMS-1Year","models":["A10-010"]},{"sku":"A10-020-AMS-2Year","models":["A10-020"]},{"sku":"A10-020-AMS-1Year","models":["A10-020"]},{"sku":"A10-020-AMS-3Year","models":["A10-020"]},{"sku":"CP50-AMS-1Year","models":["CP50"]},{"sku":"MD65-AMS-1Year","models":["MD65"]},{"sku":"MD75-AMS-2Year","models":["MD75"]},{"sku":"MD75-AMS-1Year","models":["MD75"]},{"sku":"MD86-AMS-2Year","models":["MD86"]},{"sku":"MTouch Plus-MB-AMS-2Year","models":["MTouch Plus-MB"]},{"sku":"BYOD-BOX-AMS-3Year","models":["BYOD-BOX"]},{"sku":"BYOD-BOX-AMS-2Year","models":["BYOD-BOX"]},{"sku":"BYOD-BOX-AMS-1Year","models":["BYOD-BOX"]},{"sku":"AMS-MB65-1 YEAR","models":["MB65-A001","MB65-A001 White"]},{"sku":"AMS-MB65-2 YEAR","models":["MB65-A001","MB65-A001 White"]},{"sku":"AMS-MB65-3 YEAR","models":["MB65-A001","MB65-A001 White"]},{"sku":"AMS-MB86-1 YEAR","models":["MB86-A001","MB86-A001 White"]},{"sku":"AMS-MB86-2 YEAR","models":["MB86-A001","MB86-A001 White"]},{"sku":"AMS-MB86-3 YEAR","models":["MB86-A001","MB86-A001 White"]},{"sku":"AMS-MeetingBar Focus Room-1 YEAR","models":["A24"]},{"sku":"AMS-MeetingBar Focus Room-2 YEAR","models":["A24"]},{"sku":"AMS-MeetingBar Focus Room-3 YEAR","models":["A24"]},{"sku":"AMS-MeetingBar Small Room-1 YEAR","models":["A20-010","A20-015","A20-020","A20-025"]},{"sku":"AMS-MeetingBar Small Room-2 YEAR","models":["A20-010","A20-015","A20-020","A20-025"]},{"sku":"AMS-MeetingBar Small Room-3 YEAR","models":["A20-010","A20-015","A20-020","A20-025"]},{"sku":"AMS-MVC/ZVC Extra Large Room-1 YEAR","models":["MVC940-C2-002","MVC940-C3-002","MVC940-C5-000","MVC940-C5-008","MVC960-C2-006","MVC960-C3-006","MVC S90-C5-004","MVC S90-C5-007","ZVC S90-C5-004","ZVC S90-C5-007"]},{"sku":"AMS-MVC/ZVC Extra Large Room-2 YEAR","models":["MVC940-C2-002","MVC940-C3-002","MVC940-C5-000","MVC940-C5-008","MVC960-C2-006","MVC960-C3-006","MVC S90-C5-004","MVC S90-C5-007","ZVC S90-C5-004","ZVC S90-C5-007"]},{"sku":"AMS-MVC/ZVC Extra Large Room-3 YEAR","models":["MVC940-C2-002","MVC940-C3-002","MVC940-C5-000","MVC940-C5-008","MVC960-C2-006","MVC960-C3-006","MVC S90-C5-004","MVC S90-C5-007","ZVC S90-C5-004","ZVC S90-C5-007"]},{"sku":"AMS-MVC/ZVC Focus Room-1 YEAR","models":["MVC340-C4-000","MVC300 II-C2-600","MVC300-N7i5","MVC320-C2-050","MVC320-C3-050"]},{"sku":"AMS-MVC/ZVC Focus Room-2 YEAR","models":["MVC340-C4-000","MVC300 II-C2-600","MVC300-N7i5","MVC320-C2-050","MVC320-C3-050","MVC S25-C5U-000"]},{"sku":"AMS-MVC/ZVC Focus Room-3 YEAR","models":["MVC340-C4-000","MVC300 II-C2-600","MVC300-N7i5","MVC320-C2-050","MVC320-C3-050","MVC S25-C5U-000"]},{"sku":"AMS-MVC/ZVC Large Room-1 YEAR","models":["MVC860-C2-000","MVC860-C2-211","MVC860-C3-000","MVC860-C3-211","MVC860-C5-000","MVC860-C5-710","MVC860-C5-713","ZVC860-C2-000","ZVC860-C2-211","ZVC860-C3-000","ZVC860-C5-000","ZVC860-C5-710","ZVC860-C5-713"]},{"sku":"AMS-MVC/ZVC Large Room-2 YEAR","models":["MVC860-C2-000","MVC860-C2-211","MVC860-C3-000","MVC860-C3-211","MVC860-C5-000","MVC860-C5-710","MVC860-C5-713","ZVC860-C2-000","ZVC860-C2-211","ZVC860-C3-000","ZVC860-C5-000","ZVC860-C5-710","ZVC860-C5-713"]},{"sku":"AMS-MVC/ZVC Large Room-3 YEAR","models":["MVC860-C2-000","MVC860-C2-211","MVC860-C3-000","MVC860-C3-211","MVC860-C5-000","MVC860-C5-710","MVC860-C5-713","ZVC860-C2-000","ZVC860-C2-211","ZVC860-C3-000","ZVC860-C5-000","ZVC860-C5-710","ZVC860-C5-713"]},{"sku":"AMS-MVC/ZVC Medium Room-1 YEAR","models":["MVC640-C2-050","MVC640-C2-051","MVC640-C2-510","MVC640-C2-511","MVC640-C2-D10","MVC640-C3-050","MVC640-C3-510","MVC640-C3-511","MVC640-C3-D11","MVC640-C4-000","MVC640-C4-D13","MVC640-C4-F10","MVC640-C4-F13","MVC660-C2-050","MVC660-C3-050","MVC840-C2-000","MVC840-C2-001","MVC840-C2-210","MVC840-C2-211","MVC840-C2-211-NOPOE","MVC840-C2-321","MVC840-C3-000","MVC840-C3-211","MVC840-C3-211-NOPOE","MVC840-C5-000"]},{"sku":"AMS-MVC/ZVC Medium Room-2 YEAR","models":["MVC640-C2-050","MVC640-C2-051","MVC640-C2-510","MVC640-C2-511","MVC640-C2-D10","MVC640-C3-050","MVC640-C3-510","MVC640-C3-511","MVC640-C3-D11","MVC640-C4-000","MVC640-C4-D13","MVC640-C4-F10","MVC640-C4-F13","MVC660-C2-050","MVC660-C3-050","MVC840-C2-000","MVC840-C2-001","MVC840-C2-210","MVC840-C2-211","MVC840-C2-211-NOPOE","MVC840-C2-321","MVC840-C3-000","MVC840-C3-211","MVC840-C3-211-NOPOE","MVC840-C5-000"]},{"sku":"AMS-MVC/ZVC Medium Room-3 YEAR","models":["MVC640-C2-050","MVC640-C2-051","MVC640-C2-510","MVC640-C2-511","MVC640-C2-D10","MVC640-C3-050","MVC640-C3-510","MVC640-C3-511","MVC640-C3-D11","MVC640-C4-000","MVC640-C4-D13","MVC640-C4-F10","MVC640-C4-F13","MVC660-C2-050","MVC660-C3-050","MVC840-C2-000","MVC840-C2-001","MVC840-C2-210","MVC840-C2-211","MVC840-C2-211-NOPOE","MVC840-C2-321","MVC840-C3-000","MVC840-C3-211","MVC840-C3-211-NOPOE","MVC840-C5-000"]},{"sku":"AMS-MVC/ZVC Small Room-1 YEAR","models":["MVC S60-C5-000","MVC S40 Plus-C4-000","MVC S40-C4-000","MVC S40-C5-000","MVC400-C2-000","MVC400-C2-000-WP-VCM","MVC400-C3-000","MVC400-C4-000","MVC400-N0-000","ZVC400-C2-000","ZVC400-C3-000"]},{"sku":"AMS-MVC/ZVC Small Room-2 YEAR","models":["MVC S60-C5-000","MVC S40 Plus-C4-000","MVC S40-C4-000","MVC S40-C5-000","MVC400-C2-000","MVC400-C2-000-WP-VCM","MVC400-C3-000","MVC400-C4-000","MVC400-N0-000","ZVC400-C2-000","ZVC400-C3-000"]},{"sku":"AMS-MVC/ZVC Small Room-3 YEAR","models":["MVC S60-C5-000","MVC S40 Plus-C4-000","MVC S40-C4-000","MVC S40-C5-000","MVC400-C2-000","MVC400-C2-000-WP-VCM","MVC400-C3-000","MVC400-C4-000","MVC400-N0-000","ZVC400-C2-000","ZVC400-C3-000"]},{"sku":"AMS-RoomCast-1 YEAR","models":["RoomCast"]},{"sku":"AMS-RoomCast-2 YEAR","models":["RoomCast"]},{"sku":"AMS-RoomCast-3 YEAR","models":["RoomCast"]},{"sku":"AMS-RoomPanel-1 YEAR","models":["RoomPanel","RoomPanel Plus"]},{"sku":"AMS-RoomPanel-2 YEAR","models":["RoomPanel","RoomPanel Plus"]},{"sku":"AMS-RoomPanel-3 YEAR","models":["RoomPanel","RoomPanel Plus"]},{"sku":"AMS-VC-CONSOLE-1 YEAR","models":["CTP18","Mtouch II"]},{"sku":"AMS-VC-CONSOLE-2 YEAR","models":["CTP18","Mtouch II"]},{"sku":"AMS-VC-CONSOLE-3 YEAR","models":["CTP18","Mtouch II"]},{"sku":"AMS-VC-MIC-1 YEAR","models":["VCM34","VCM35","VCM36","VCM38","CPW90 package","Mspeaker","MSPEECH"]},{"sku":"AMS-VC-MIC-2 YEAR","models":["VCM34","VCM35","VCM36","VCM38","CPW90 package","Mspeaker","MSPEECH"]},{"sku":"AMS-VC-MIC-3 YEAR","models":["VCM34","VCM35","VCM36","VCM38","CPW90 package","Mspeaker","MSPEECH"]},{"sku":"AMS-VC-MINIPC-1 YEAR","models":["Mcore","MCore pro","MCore-OPS"]},{"sku":"AMS-VC-MINIPC-2 YEAR","models":["Mcore","MCore pro","MCore-OPS"]},{"sku":"AMS-VC-MINIPC-3 YEAR","models":["Mcore","MCore pro","MCore-OPS"]},{"sku":"AMS-VC-SHARING-1 YEAR","models":["WPP20","WPP30","VCH50","VCH51","MSHARE"]},{"sku":"AMS-VC-SHARING-2 YEAR","models":["WPP20","WPP30","VCH50","VCH51","MSHARE"]},{"sku":"AMS-VC-SHARING-3 YEAR","models":["WPP20","WPP30","VCH50","VCH51","MSHARE"]}],"fsm":[{"sku":"CLS120-FSM-3Year","models":["CLS120"]},{"sku":"CLS120-FSM-5Year","models":["CLS120"]},{"sku":"CLS120-FSM-4Year","models":["CLS120"]},{"sku":"RoomCast E2-FSM-3Year","models":["RoomCast E2"]},{"sku":"MB75C-EDLA-FSM-5Year","models":["MB75C-EDLA"]},{"sku":"MB65Pro-A02-FSM-5Year","models":["MB65Pro-A02"]},{"sku":"MVC S90-C5U-004-FSM-3Year","models":["MVC S90-C5U-004"]},{"sku":"UVC40 E2-FSM-3Year","models":["UVC40 E2"]},{"sku":"MTouch E2-FSM-3Year","models":["MTouch E2"]},{"sku":"RoomSensor-FSM-3Year","models":["RoomSensor"]},{"sku":"MB-FS-Lift-FSM-4Year","models":["MB-FS-Lift"]},{"sku":"AVHub-FSM-4Year","models":["AVHub"]},{"sku":"MCore-OPS-FSM-4Year","models":["MCore-OPS"]},{"sku":"MTouch Plus-FSM-5Year","models":["MTouch Plus"]},{"sku":"MD65-FSM-5Year","models":["MD65"]},{"sku":"UVC86 Black-FSM-3Year","models":["UVC86 Black"]},{"sku":"RoomPanel E2-FSM-3Year","models":["RoomPanel E2"]},{"sku":"UVC34-FSM-3Year","models":["UVC34"]},{"sku":"MVC-BYOD-Extender-FSM-5Year","models":["MVC-BYOD-Extender"]},{"sku":"MCore4-ZR-FSM-4Year","models":["MCore4-ZR"]},{"sku":"MD55-FSM-5Year","models":["MD55"]},{"sku":"VCH51 Package-FSM-3Year","models":["VCH51 Package"]},{"sku":"MVC S80-C5U-000-FSM-3Year","models":["MVC S80-C5U-000"]},{"sku":"A25-010-FSM-4Year","models":["A25-010"]},{"sku":"UVC85-BYOD-200-FSM-4Year","models":["UVC85-BYOD-200"]},{"sku":"MTouch Plus-FSM-3Year","models":["MTouch Plus"]},{"sku":"MB75Pro-A02-FSM-5Year","models":["MB75Pro-A02"]},{"sku":"MTower-FSM-5Year","models":["MTower"]},{"sku":"MCore4-ZR-FSM-3Year","models":["MCore4-ZR"]},{"sku":"M500Pro-0010-FSM-5Year","models":["M500Pro-0010"]},{"sku":"YPS20-FSM-3Year","models":["YPS20"]},{"sku":"MCoreKit-C5U-ZR-FSM-3Year","models":["MCoreKit-C5U-ZR"]},{"sku":"A30-020-FSM-4Year","models":["A30-020"]},{"sku":"RoomSensor Pro-FSM-5Year","models":["RoomSensor Pro"]},{"sku":"MCoreKit-C5U-MS-FSM-3Year","models":["MCoreKit-C5U-MS"]},{"sku":"MCore-OPS-G2T-FSM-4Year","models":["MCore-OPS-G2T"]},{"sku":"A50-010-FSM-4Year","models":["A50-010"]},{"sku":"M500-0010-FSM-5Year","models":["M500-0010"]},{"sku":"SmartVision 80-FSM-4Year","models":["SmartVision 80"]},{"sku":"A25-031-FSM-5Year","models":["A25-031"]},{"sku":"MVC S40-C5U-000-FSM-5Year","models":["MVC S40-C5U-000"]},{"sku":"A50-031-FSM-4Year","models":["A50-031"]},{"sku":"ZVC S98-C5U-004-FSM-4Year","models":["ZVC S98-C5U-004"]},{"sku":"MCore Lite-MS-FSM-4Year","models":["MCore Lite-MS"]},{"sku":"VCM35-FSM-3Year","models":["VCM35"]},{"sku":"VCM35-FSM-4Year","models":["VCM35"]},{"sku":"CTP18-STD-FSM-3Year","models":["CTP18-STD"]},{"sku":"MCore-OPS-G2-FSM-5Year","models":["MCore-OPS-G2"]},{"sku":"SmartVision 60-FSM-3Year","models":["SmartVision 60"]},{"sku":"A30-020-FSM-3Year","models":["A30-020"]},{"sku":"CPE40-FSM-3Year","models":["CPE40"]},{"sku":"A25-010-FSM-3Year","models":["A25-010"]},{"sku":"VCM36-W Package-FSM-3Year","models":["VCM36-W Package"]},{"sku":"ZVC S80-C5U-000-FSM-5Year","models":["ZVC S80-C5U-000"]},{"sku":"A25-010-FSM-5Year","models":["A25-010"]},{"sku":"VCM36-W Package-FSM-5Year","models":["VCM36-W Package"]},{"sku":"MCore-OPS-G2T-FSM-3Year","models":["MCore-OPS-G2T"]},{"sku":"UVC85-BYOD-200-FSM-5Year","models":["UVC85-BYOD-200"]},{"sku":"CPE40-FSM-4Year","models":["CPE40"]},{"sku":"PA20-FSM-5Year","models":["PA20"]},{"sku":"MCore-OPS-T-FSM-3Year","models":["MCore-OPS-T"]},{"sku":"MB75Pro-A02-FSM-3Year","models":["MB75Pro-A02"]},{"sku":"CMKit-121-FSM-5Year","models":["CMKit-121"]},{"sku":"VCM35-FSM-5Year","models":["VCM35"]},{"sku":"CM20-FSM-4Year","models":["CM20"]},{"sku":"M500-0010-FSM-4Year","models":["M500-0010"]},{"sku":"ZVC S40-C5U-000-FSM-3Year","models":["ZVC S40-C5U-000"]},{"sku":"MShare-FSM-4Year","models":["MShare"]},{"sku":"A30-010-FSM-4Year","models":["A30-010"]},{"sku":"MVC S80-C5U-000-FSM-4Year","models":["MVC S80-C5U-000"]},{"sku":"A40-031-FSM-3Year","models":["A40-031"]},{"sku":"RoomPanel Plus E2-FSM-4Year","models":["RoomPanel Plus E2"]},{"sku":"MTouch E2-FSM-5Year","models":["MTouch E2"]},{"sku":"MVC S98-C5U-004-FSM-3Year","models":["MVC S98-C5U-004"]},{"sku":"VCH51 Package-FSM-4Year","models":["VCH51 Package"]},{"sku":"MB65Pro-A02-FSM-4Year","models":["MB65Pro-A02"]},{"sku":"M500Pro-0010-FSM-3Year","models":["M500Pro-0010"]},{"sku":"MCore Lite-MS-FSM-3Year","models":["MCore Lite-MS"]},{"sku":"MB75Pro-A02-FSM-4Year","models":["MB75Pro-A02"]},{"sku":"RoomPanel E2-FSM-4Year","models":["RoomPanel E2"]},{"sku":"CM50-FSM-3Year","models":["CM50"]},{"sku":"ZVC S80-C5U-000-FSM-4Year","models":["ZVC S80-C5U-000"]},{"sku":"MB65C-A02-FSM-4Year","models":["MB65C-A02"]},{"sku":"CTP25-FSM-4Year","models":["CTP25"]},{"sku":"RoomPanel E2-FSM-5Year","models":["RoomPanel E2"]},{"sku":"ZVC S98-C5U-004-FSM-5Year","models":["ZVC S98-C5U-004"]},{"sku":"A50-010-FSM-3Year","models":["A50-010"]},{"sku":"AVHub-FSM-5Year","models":["AVHub"]},{"sku":"CM50Kit-P100-FSM-4Year","models":["CM50Kit-P100"]},{"sku":"MSpeaker Pro-FSM-5Year","models":["MSpeaker Pro"]},{"sku":"RoomPanel Plus E2-FSM-3Year","models":["RoomPanel Plus E2"]},{"sku":"MB-6X Pro-FSM-4Year","models":["MB-6X Pro"]},{"sku":"CP50-FSM-5Year","models":["CP50"]},{"sku":"MB75C-EDLA-FSM-3Year","models":["MB75C-EDLA"]},{"sku":"UVC30 ContentCamKit-FSM-5Year","models":["UVC30 ContentCamKit"]},{"sku":"VCH51 Package-FSM-5Year","models":["VCH51 Package"]},{"sku":"A30-020-FSM-5Year","models":["A30-020"]},{"sku":"MB65C-A02-FSM-3Year","models":["MB65C-A02"]},{"sku":"RoomCast E2-FSM-4Year","models":["RoomCast E2"]},{"sku":"CP50-FSM-4Year","models":["CP50"]},{"sku":"MCoreKit-C4U-MS-FSM-5Year","models":["MCoreKit-C4U-MS"]},{"sku":"RoomSensor-FSM-4Year","models":["RoomSensor"]},{"sku":"MVC S40-C5U-000-FSM-4Year","models":["MVC S40-C5U-000"]},{"sku":"CTP25-FSM-3Year","models":["CTP25"]},{"sku":"VCR11-FSM-5Year","models":["VCR11"]},{"sku":"CM20-FSM-5Year","models":["CM20"]},{"sku":"CM50-FSM-5Year","models":["CM50"]},{"sku":"CM20-FSM-3Year","models":["CM20"]},{"sku":"VCM36-W Package-FSM-4Year","models":["VCM36-W Package"]},{"sku":"A50-031-FSM-5Year","models":["A50-031"]},{"sku":"SmartVision 40-FSM-5Year","models":["SmartVision 40"]},{"sku":"MCore4-MS-FSM-4Year","models":["MCore4-MS"]},{"sku":"Mshare E2-FSM-3Year","models":["Mshare E2"]},{"sku":"A40-031-FSM-4Year","models":["A40-031"]},{"sku":"MB-6X Pro-FSM-5Year","models":["MB-6X Pro"]},{"sku":"SmartVision 80-FSM-3Year","models":["SmartVision 80"]},{"sku":"MTouch Plus-MB-FSM-3Year","models":["MTouch Plus-MB"]},{"sku":"A25-031-FSM-3Year","models":["A25-031"]},{"sku":"MCore4-MS-FSM-5Year","models":["MCore4-MS"]},{"sku":"MB86Pro-A02-FSM-4Year","models":["MB86Pro-A02"]},{"sku":"AP08-FSM-3Year","models":["AP08"]},{"sku":"MVC S98-C5U-004-FSM-4Year","models":["MVC S98-C5U-004"]},{"sku":"MB65C-A02-FSM-5Year","models":["MB65C-A02"]},{"sku":"SmartVision 80-FSM-5Year","models":["SmartVision 80"]},{"sku":"MB86Pro-A02-FSM-3Year","models":["MB86Pro-A02"]},{"sku":"ZVC S80-C5U-000-FSM-3Year","models":["ZVC S80-C5U-000"]},{"sku":"CMKit-121-FSM-4Year","models":["CMKit-121"]},{"sku":"MB-Remote-FSM-5Year","models":["MB-Remote"]},{"sku":"PA20-FSM-3Year","models":["PA20"]},{"sku":"UVC40 E2-FSM-5Year","models":["UVC40 E2"]},{"sku":"ZVC S40-C5U-000-FSM-5Year","models":["ZVC S40-C5U-000"]},{"sku":"MCore-OPS-i7-FSM-4Year","models":["MCore-OPS-i7"]},{"sku":"MCoreKit-C5U-ZR-FSM-5Year","models":["MCoreKit-C5U-ZR"]},{"sku":"MB86Pro-A02-FSM-5Year","models":["MB86Pro-A02"]},{"sku":"CS10-FSM-5Year","models":["CS10"]},{"sku":"MB65Pro-A02-FSM-3Year","models":["MB65Pro-A02"]},{"sku":"MCore-OPS-G2-FSM-4Year","models":["MCore-OPS-G2"]},{"sku":"ZVC S90-C5U-004-FSM-3Year","models":["ZVC S90-C5U-004"]},{"sku":"AVHub-FSM-3Year","models":["AVHub"]},{"sku":"UVC30 Room-FSM-4Year","models":["UVC30 Room"]},{"sku":"CTP25-FSM-5Year","models":["CTP25"]},{"sku":"MCore-OPS-i7-FSM-3Year","models":["MCore-OPS-i7"]},{"sku":"A50-031-FSM-3Year","models":["A50-031"]},{"sku":"MCore-OPS-G2-FSM-3Year","models":["MCore-OPS-G2"]},{"sku":"MVC S40-C5U-000-FSM-3Year","models":["MVC S40-C5U-000"]},{"sku":"CPE40-FSM-5Year","models":["CPE40"]},{"sku":"MCore-OPS-i7-FSM-5Year","models":["MCore-OPS-i7"]},{"sku":"MVC S80-C5U-000-FSM-5Year","models":["MVC S80-C5U-000"]},{"sku":"MCore4-MS-FSM-3Year","models":["MCore4-MS"]},{"sku":"MB-12X Pro-FSM-3Year","models":["MB-12X Pro"]},{"sku":"Mshare E2-FSM-4Year","models":["Mshare E2"]},{"sku":"WPP30-FSM-4Year","models":["WPP30"]},{"sku":"MD86-FSM-4Year","models":["MD86"]},{"sku":"A40-031-FSM-5Year","models":["A40-031"]},{"sku":"A24-FSM-4Year","models":["A24"]},{"sku":"MCore4-ZR-FSM-5Year","models":["MCore4-ZR"]},{"sku":"M500-0010-FSM-3Year","models":["M500-0010"]},{"sku":"UVC60-FSM-5Year","models":["UVC60"]},{"sku":"MCoreKit-C5U-ZR-FSM-4Year","models":["MCoreKit-C5U-ZR"]},{"sku":"MTouch Plus-MB-FSM-5Year","models":["MTouch Plus-MB"]},{"sku":"MB65C-EDLA-FSM-3Year","models":["MB65C-EDLA"]},{"sku":"CM50Kit-P100-FSM-3Year","models":["CM50Kit-P100"]},{"sku":"MTower-FSM-4Year","models":["MTower"]},{"sku":"MCore-OPS-G2T-FSM-5Year","models":["MCore-OPS-G2T"]},{"sku":"UVC85-FSM-5Year","models":["UVC85"]},{"sku":"MCoreKit-C4U-MS-FSM-4Year","models":["MCoreKit-C4U-MS"]},{"sku":"MCore-OPS-T-FSM-4Year","models":["MCore-OPS-T"]},{"sku":"WPP30-FSM-3Year","models":["WPP30"]},{"sku":"MCoreKit-C5U-MS-FSM-4Year","models":["MCoreKit-C5U-MS"]},{"sku":"RoomSensor Pro-FSM-4Year","models":["RoomSensor Pro"]},{"sku":"RoomSensor Pro-FSM-3Year","models":["RoomSensor Pro"]},{"sku":"MTouch E2-FSM-4Year","models":["MTouch E2"]},{"sku":"A30-010-FSM-5Year","models":["A30-010"]},{"sku":"ZVC S40-C5U-000-FSM-4Year","models":["ZVC S40-C5U-000"]},{"sku":"UVC86 Black-FSM-4Year","models":["UVC86 Black"]},{"sku":"MVC S98-C5U-004-FSM-5Year","models":["MVC S98-C5U-004"]},{"sku":"ZVC S98-C5U-004-FSM-3Year","models":["ZVC S98-C5U-004"]},{"sku":"MCore-OPS-T-FSM-5Year","models":["MCore-OPS-T"]},{"sku":"UVC40 E2-FSM-4Year","models":["UVC40 E2"]},{"sku":"PA20-FSM-4Year","models":["PA20"]},{"sku":"A50-010-FSM-5Year","models":["A50-010"]},{"sku":"A25-031-FSM-4Year","models":["A25-031"]},{"sku":"MShare-FSM-3Year","models":["MShare"]},{"sku":"SmartVision 40-FSM-3Year","models":["SmartVision 40"]},{"sku":"A30-010-FSM-3Year","models":["A30-010"]},{"sku":"RoomPanel Plus E2-FSM-5Year","models":["RoomPanel Plus E2"]},{"sku":"SmartVision 60-FSM-5Year","models":["SmartVision 60"]},{"sku":"CTP18-STD-FSM-4Year","models":["CTP18-STD"]},{"sku":"MB-6X Pro-FSM-3Year","models":["MB-6X Pro"]},{"sku":"MCoreKit-C5U-MS-FSM-5Year","models":["MCoreKit-C5U-MS"]},{"sku":"CMKit-121-FSM-3Year","models":["CMKit-121"]},{"sku":"MTower-FSM-3Year","models":["MTower"]},{"sku":"MVC S50-C5U-000-FSM-3Year","models":["MVC S50-C5U-000"]},{"sku":"MVC S50-C5U-000-FSM-5Year","models":["MVC S50-C5U-000"]},{"sku":"MVC S50-C5U-000-FSM-4Year","models":["MVC S50-C5U-000"]},{"sku":"ZVC S50-C5U-000-FSM-3Year","models":["ZVC S50-C5U-000"]},{"sku":"ZVC S50-C5U-000-FSM-4Year","models":["ZVC S50-C5U-000"]},{"sku":"ZVC S50-C5U-000-FSM-5Year","models":["ZVC S50-C5U-000"]},{"sku":"ZVC S90-C5U-004-FSM-5Year","models":["ZVC S90-C5U-004"]},{"sku":"ZVC S90-C5U-004-FSM-4Year","models":["ZVC S90-C5U-004"]},{"sku":"UVC86-FSM-5Year","models":["UVC86"]},{"sku":"UVC86-FSM-4Year","models":["UVC86"]},{"sku":"UVC86-FSM-3Year","models":["UVC86"]},{"sku":"MCore Lite-MS-FSM-5Year","models":["MCore Lite-MS"]},{"sku":"UVC60-FSM-3Year","models":["UVC60"]},{"sku":"UVC60-FSM-4Year","models":["UVC60"]},{"sku":"MTouch Plus-FSM-4Year","models":["MTouch Plus"]},{"sku":"UVC86 Black-FSM-5Year","models":["UVC86 Black"]},{"sku":"UVC34-FSM-4Year","models":["UVC34"]},{"sku":"UVC34-FSM-5Year","models":["UVC34"]},{"sku":"MShare-FSM-5Year","models":["MShare"]},{"sku":"SmartVision 40-FSM-4Year","models":["SmartVision 40"]},{"sku":"UVC85-FSM-3Year","models":["UVC85"]},{"sku":"UVC85-FSM-4Year","models":["UVC85"]},{"sku":"MCoreKit-C0-MS-FSM-3Year","models":["MCoreKit-C0-MS"]},{"sku":"MCoreKit-C0-MS-FSM-5Year","models":["MCoreKit-C0-MS"]},{"sku":"MCoreKit-C0-MS-FSM-4Year","models":["MCoreKit-C0-MS"]},{"sku":"CS10-D-FSM-4Year","models":["CS10-D"]},{"sku":"CS10-D-FSM-5Year","models":["CS10-D"]},{"sku":"CS10-D-FSM-3Year","models":["CS10-D"]},{"sku":"MSpeaker Pro-FSM-3Year","models":["MSpeaker Pro"]},{"sku":"MSpeaker Pro-FSM-4Year","models":["MSpeaker Pro"]},{"sku":"Mshare E2-FSM-5Year","models":["Mshare E2"]},{"sku":"UVC30 Room-FSM-5Year","models":["UVC30 Room"]},{"sku":"UVC30 Room-FSM-3Year","models":["UVC30 Room"]},{"sku":"UVC30 ContentCamKit-FSM-4Year","models":["UVC30 ContentCamKit"]},{"sku":"UVC30 ContentCamKit-FSM-3Year","models":["UVC30 ContentCamKit"]},{"sku":"A40-010-FSM-3Year","models":["A40-010"]},{"sku":"A40-010-FSM-5Year","models":["A40-010"]},{"sku":"A40-010-FSM-4Year","models":["A40-010"]},{"sku":"A25-BYOM-FSM-4Year","models":["A25-BYOM"]},{"sku":"A25-BYOM-FSM-5Year","models":["A25-BYOM"]},{"sku":"A25-BYOM-FSM-3Year","models":["A25-BYOM"]},{"sku":"MCoreKit-C4U-MS-FSM-3Year","models":["MCoreKit-C4U-MS"]},{"sku":"CM50Kit-P100-FSM-5Year","models":["CM50Kit-P100"]},{"sku":"UVC86 E2-FSM-3Year","models":["UVC86 E2"]},{"sku":"UVC86 E2-FSM-5Year","models":["UVC86 E2"]},{"sku":"UVC86 E2-FSM-4Year","models":["UVC86 E2"]},{"sku":"CM50Kit-B121-FSM-5Year","models":["CM50Kit-B121"]},{"sku":"CM50Kit-B121-FSM-3Year","models":["CM50Kit-B121"]},{"sku":"CM50Kit-B121-FSM-4Year","models":["CM50Kit-B121"]},{"sku":"MB75C-EDLA-FSM-4Year","models":["MB75C-EDLA"]},{"sku":"MB65C-EDLA-FSM-4Year","models":["MB65C-EDLA"]},{"sku":"MB65C-EDLA-FSM-5Year","models":["MB65C-EDLA"]},{"sku":"VCM36-W Pro Package-FSM-4Year","models":["VCM36-W Pro Package"]},{"sku":"VCM36-W Pro Package-FSM-3Year","models":["VCM36-W Pro Package"]},{"sku":"VCM36-W Pro Package-FSM-5Year","models":["VCM36-W Pro Package"]},{"sku":"MSketch-FSM-3Year","models":["MSketch"]},{"sku":"MSketch-FSM-4Year","models":["MSketch"]},{"sku":"MSketch-FSM-5Year","models":["MSketch"]},{"sku":"RCH240-FSM-5Year","models":["RCH240"]},{"sku":"RCH240-FSM-3Year","models":["RCH240"]},{"sku":"RCH240-FSM-4Year","models":["RCH240"]},{"sku":"VCH51 Pro Package-FSM-4Year","models":["VCH51 Pro Package"]},{"sku":"VCH51 Pro Package-FSM-3Year","models":["VCH51 Pro Package"]},{"sku":"VCH51 Pro Package-FSM-5Year","models":["VCH51 Pro Package"]},{"sku":"RoomCast E2-FSM-5Year","models":["RoomCast E2"]},{"sku":"AVBridge-FSM-4Year","models":["AVBridge"]},{"sku":"AVBridge-FSM-5Year","models":["AVBridge"]},{"sku":"AVBridge-FSM-3Year","models":["AVBridge"]},{"sku":"RCH80-FSM-3Year","models":["RCH80"]},{"sku":"RCH80-FSM-5Year","models":["RCH80"]},{"sku":"RCH80-FSM-4Year","models":["RCH80"]},{"sku":"MVC S90-C5U-004-FSM-5Year","models":["MVC S90-C5U-004"]},{"sku":"MVC S90-C5U-004-FSM-4Year","models":["MVC S90-C5U-004"]},{"sku":"VCM35 Pro-FSM-5Year","models":["VCM35 Pro"]},{"sku":"VCM35 Pro-FSM-4Year","models":["VCM35 Pro"]},{"sku":"VCM35 Pro-FSM-3Year","models":["VCM35 Pro"]},{"sku":"VCR11-FSM-3Year","models":["VCR11"]},{"sku":"VCR11-FSM-4Year","models":["VCR11"]},{"sku":"CS10-FSM-4Year","models":["CS10"]},{"sku":"CS10-FSM-3Year","models":["CS10"]},{"sku":"MTouch Plus-Ex Package-FSM-3Year","models":["MTouch Plus-Ex Package"]},{"sku":"MTouch Plus-Ex Package-FSM-5Year","models":["MTouch Plus-Ex Package"]},{"sku":"MTouch Plus-Ex Package-FSM-4Year","models":["MTouch Plus-Ex Package"]},{"sku":"AP08-FSM-4Year","models":["AP08"]},{"sku":"AP08-FSM-5Year","models":["AP08"]},{"sku":"CM50-FSM-4Year","models":["CM50"]},{"sku":"MCore-OPS-FSM-5Year","models":["MCore-OPS"]},{"sku":"MCore-OPS-FSM-3Year","models":["MCore-OPS"]},{"sku":"MB65Pro-FSM-4Year","models":["MB65Pro"]},{"sku":"MB65Pro-FSM-5Year","models":["MB65Pro"]},{"sku":"MB65Pro-FSM-3Year","models":["MB65Pro"]},{"sku":"MB75Pro-FSM-4Year","models":["MB75Pro"]},{"sku":"MB75Pro-FSM-5Year","models":["MB75Pro"]},{"sku":"MB75Pro-FSM-3Year","models":["MB75Pro"]},{"sku":"CTP18-STD-FSM-5Year","models":["CTP18-STD"]},{"sku":"MB86Pro-FSM-5Year","models":["MB86Pro"]},{"sku":"MB86Pro-FSM-4Year","models":["MB86Pro"]},{"sku":"MB86Pro-FSM-3Year","models":["MB86Pro"]},{"sku":"MD55-FSM-4Year","models":["MD55"]},{"sku":"A24-FSM-3Year","models":["A24"]},{"sku":"A24-FSM-5Year","models":["A24"]},{"sku":"EN300-FSM-5Year","models":["EN300"]},{"sku":"EN300-FSM-3Year","models":["EN300"]},{"sku":"EN300-FSM-4Year","models":["EN300"]},{"sku":"YPS20-FSM-4Year","models":["YPS20"]},{"sku":"YPS20-FSM-5Year","models":["YPS20"]},{"sku":"CT200-FSM-5Year","models":["CT200"]},{"sku":"CT200-FSM-4Year","models":["CT200"]},{"sku":"CT200-FSM-3Year","models":["CT200"]},{"sku":"RCH40 E2-FSM-3Year","models":["RCH40 E2"]},{"sku":"RCH40 E2-FSM-4Year","models":["RCH40 E2"]},{"sku":"RCH40 E2-FSM-5Year","models":["RCH40 E2"]},{"sku":"UVC85-BYOD-200-FSM-3Year","models":["UVC85-BYOD-200"]},{"sku":"MVC860-C5U-000-FSM-5Year","models":["MVC860-C5U-000"]},{"sku":"MVC860-C5U-000-FSM-4Year","models":["MVC860-C5U-000"]},{"sku":"MVC860-C5U-000-FSM-3Year","models":["MVC860-C5U-000"]},{"sku":"SmartVision 60-FSM-4Year","models":["SmartVision 60"]},{"sku":"MB-12X Pro-FSM-4Year","models":["MB-12X Pro"]},{"sku":"MB-12X Pro-FSM-5Year","models":["MB-12X Pro"]},{"sku":"WPP30-FSM-5Year","models":["WPP30"]},{"sku":"MVC-BYOD-Extender-FSM-3Year","models":["MVC-BYOD-Extender"]},{"sku":"MVC-BYOD-Extender-FSM-4Year","models":["MVC-BYOD-Extender"]},{"sku":"RoomSensor-FSM-5Year","models":["RoomSensor"]},{"sku":"CT300-FSM-3Year","models":["CT300"]},{"sku":"CT300-FSM-4Year","models":["CT300"]},{"sku":"CT300-FSM-5Year","models":["CT300"]},{"sku":"DE300-FSM-4Year","models":["DE300"]},{"sku":"DE300-FSM-5Year","models":["DE300"]},{"sku":"DE300-FSM-3Year","models":["DE300"]},{"sku":"M500Pro-0010-FSM-4Year","models":["M500Pro-0010"]},{"sku":"A10-010-FSM-4Year","models":["A10-010"]},{"sku":"A10-010-FSM-5Year","models":["A10-010"]},{"sku":"A10-010-FSM-3Year","models":["A10-010"]},{"sku":"A10-020-FSM-5Year","models":["A10-020"]},{"sku":"A10-020-FSM-3Year","models":["A10-020"]},{"sku":"A10-020-FSM-4Year","models":["A10-020"]},{"sku":"CP50-FSM-3Year","models":["CP50"]},{"sku":"MD65-FSM-4Year","models":["MD65"]},{"sku":"MD75-FSM-5Year","models":["MD75"]},{"sku":"MD75-FSM-4Year","models":["MD75"]},{"sku":"MD86-FSM-5Year","models":["MD86"]},{"sku":"MB-FS-Lift-FSM-5Year","models":["MB-FS-Lift"]},{"sku":"MB-FS-Lift-FSM-3Year","models":["MB-FS-Lift"]},{"sku":"MB-Remote-FSM-3Year","models":["MB-Remote"]},{"sku":"MB-Remote-FSM-4Year","models":["MB-Remote"]},{"sku":"MTouch Plus-MB-FSM-4Year","models":["MTouch Plus-MB"]},{"sku":"BYOD-BOX-FSM-3Year","models":["BYOD-BOX"]},{"sku":"BYOD-BOX-FSM-5Year","models":["BYOD-BOX"]},{"sku":"BYOD-BOX-FSM-4Year","models":["BYOD-BOX"]},{"sku":"FSM-MB65-3 YEAR","models":["MB65-A001","MB65-A001 White"]},{"sku":"FSM-MB65-4 YEAR","models":["MB65-A001","MB65-A001 White"]},{"sku":"FSM-MB65-5 YEAR","models":["MB65-A001","MB65-A001 White"]},{"sku":"FSM-MB86-3 YEAR","models":["MB86-A001","MB86-A001 White"]},{"sku":"FSM-MB86-4 YEAR","models":["MB86-A001","MB86-A001 White"]},{"sku":"FSM-MB86-5 YEAR","models":["MB86-A001","MB86-A001 White"]},{"sku":"FSM-MeetingBar Small Room-3 YEAR","models":["A20-010","A20-015","A20-020","A20-025"]},{"sku":"FSM-MeetingBar Small Room-4 YEAR","models":["A20-010","A20-015","A20-020","A20-025"]},{"sku":"FSM-MeetingBar Small Room-5 YEAR","models":["A20-010","A20-015","A20-020","A20-025"]},{"sku":"FSM-MVC/ZVC Extra Large Room-3 YEAR","models":["MVC940-C2-002","MVC940-C3-002","MVC940-C5-000","MVC940-C5-008","MVC960-C2-006","MVC960-C3-006","MVC S90-C5-004","MVC S90-C5-007","ZVC S90-C5-004","ZVC S90-C5-007"]},{"sku":"FSM-MVC/ZVC Extra Large Room-4 YEAR","models":["MVC940-C2-002","MVC940-C3-002","MVC940-C5-000","MVC940-C5-008","MVC960-C2-006","MVC960-C3-006","MVC S90-C5-004","MVC S90-C5-007","ZVC S90-C5-004","ZVC S90-C5-007"]},{"sku":"FSM-MVC/ZVC Extra Large Room-5 YEAR","models":["MVC940-C2-002","MVC940-C3-002","MVC940-C5-000","MVC940-C5-008","MVC960-C2-006","MVC960-C3-006","MVC S90-C5-004","MVC S90-C5-007","ZVC S90-C5-004","ZVC S90-C5-007"]},{"sku":"FSM-MVC/ZVC Focus Room-3 YEAR","models":["MVC340-C4-000","MVC300 II-C2-600","MVC300-N7i5","MVC320-C2-050","MVC320-C3-050"]},{"sku":"FSM-MVC/ZVC Focus Room-4 YEAR","models":["MVC340-C4-000","MVC300 II-C2-600","MVC300-N7i5","MVC320-C2-050","MVC320-C3-050","MVC S25-C5U-000"]},{"sku":"FSM-MVC/ZVC Focus Room-5 YEAR","models":["MVC340-C4-000","MVC300 II-C2-600","MVC300-N7i5","MVC320-C2-050","MVC320-C3-050","MVC S25-C5U-000"]},{"sku":"FSM-MVC/ZVC Large Room-3 YEAR","models":["MVC860-C2-000","MVC860-C2-211","MVC860-C3-000","MVC860-C3-211","MVC860-C5-000","MVC860-C5-710","MVC860-C5-713","ZVC860-C2-000","ZVC860-C2-211","ZVC860-C3-000","ZVC860-C5-000","ZVC860-C5-710","ZVC860-C5-713"]},{"sku":"FSM-MVC/ZVC Large Room-4 YEAR","models":["MVC860-C2-000","MVC860-C2-211","MVC860-C3-000","MVC860-C3-211","MVC860-C5-000","MVC860-C5-710","MVC860-C5-713","ZVC860-C2-000","ZVC860-C2-211","ZVC860-C3-000","ZVC860-C5-000","ZVC860-C5-710","ZVC860-C5-713"]},{"sku":"FSM-MVC/ZVC Large Room-5 YEAR","models":["MVC860-C2-000","MVC860-C2-211","MVC860-C3-000","MVC860-C3-211","MVC860-C5-000","MVC860-C5-710","MVC860-C5-713","ZVC860-C2-000","ZVC860-C2-211","ZVC860-C3-000","ZVC860-C5-000","ZVC860-C5-710","ZVC860-C5-713"]},{"sku":"FSM-MVC/ZVC Medium Room-3 YEAR","models":["MVC640-C2-050","MVC640-C2-051","MVC640-C2-510","MVC640-C2-511","MVC640-C2-D10","MVC640-C3-050","MVC640-C3-510","MVC640-C3-511","MVC640-C3-D11","MVC640-C4-000","MVC640-C4-D13","MVC640-C4-F10","MVC640-C4-F13","MVC660-C2-050","MVC660-C3-050","MVC840-C2-000","MVC840-C2-001","MVC840-C2-210","MVC840-C2-211","MVC840-C2-211-NOPOE","MVC840-C2-321","MVC840-C3-000","MVC840-C3-211","MVC840-C3-211-NOPOE","MVC840-C5-000"]},{"sku":"FSM-MVC/ZVC Medium Room-4 YEAR","models":["MVC640-C2-050","MVC640-C2-051","MVC640-C2-510","MVC640-C2-511","MVC640-C2-D10","MVC640-C3-050","MVC640-C3-510","MVC640-C3-511","MVC640-C3-D11","MVC640-C4-000","MVC640-C4-D13","MVC640-C4-F10","MVC640-C4-F13","MVC660-C2-050","MVC660-C3-050","MVC840-C2-000","MVC840-C2-001","MVC840-C2-210","MVC840-C2-211","MVC840-C2-211-NOPOE","MVC840-C2-321","MVC840-C3-000","MVC840-C3-211","MVC840-C3-211-NOPOE","MVC840-C5-000"]},{"sku":"FSM-MVC/ZVC Medium Room-5 YEAR","models":["MVC640-C2-050","MVC640-C2-051","MVC640-C2-510","MVC640-C2-511","MVC640-C2-D10","MVC640-C3-050","MVC640-C3-510","MVC640-C3-511","MVC640-C3-D11","MVC640-C4-000","MVC640-C4-D13","MVC640-C4-F10","MVC640-C4-F13","MVC660-C2-050","MVC660-C3-050","MVC840-C2-000","MVC840-C2-001","MVC840-C2-210","MVC840-C2-211","MVC840-C2-211-NOPOE","MVC840-C2-321","MVC840-C3-000","MVC840-C3-211","MVC840-C3-211-NOPOE","MVC840-C5-000"]},{"sku":"FSM-MVC/ZVC Small Room-3 YEAR","models":["MVC S60-C5-000","MVC S40 Plus-C4-000","MVC S40-C4-000","MVC S40-C5-000","MVC400-C2-000","MVC400-C2-000-WP-VCM","MVC400-C3-000","MVC400-C4-000","MVC400-N0-000","ZVC400-C2-000","ZVC400-C3-000"]},{"sku":"FSM-MVC/ZVC Small Room-4 YEAR","models":["MVC S60-C5-000","MVC S40 Plus-C4-000","MVC S40-C4-000","MVC S40-C5-000","MVC400-C2-000","MVC400-C2-000-WP-VCM","MVC400-C3-000","MVC400-C4-000","MVC400-N0-000","ZVC400-C2-000","ZVC400-C3-000"]},{"sku":"FSM-MVC/ZVC Small Room-5 YEAR","models":["MVC S60-C5-000","MVC S40 Plus-C4-000","MVC S40-C4-000","MVC S40-C5-000","MVC400-C2-000","MVC400-C2-000-WP-VCM","MVC400-C3-000","MVC400-C4-000","MVC400-N0-000","ZVC400-C2-000","ZVC400-C3-000"]},{"sku":"FSM-RoomCast-3 YEAR","models":["RoomCast"]},{"sku":"FSM-RoomCast-4 YEAR","models":["RoomCast"]},{"sku":"FSM-RoomCast-5 YEAR","models":["RoomCast"]},{"sku":"FSM-RoomPanel-3 YEAR","models":["RoomPanel","RoomPanel Plus"]},{"sku":"FSM-RoomPanel-4 YEAR","models":["RoomPanel","RoomPanel Plus"]},{"sku":"FSM-RoomPanel-5 YEAR","models":["RoomPanel","RoomPanel Plus"]},{"sku":"FSM-RoomSensor-3 YEAR","models":["RoomSensor"]},{"sku":"FSM-RoomSensor-4 YEAR","models":["RoomSensor"]},{"sku":"FSM-RoomSensor-5 YEAR","models":["RoomSensor"]},{"sku":"FSM-VC-ADAPTER-3 YEAR","models":["USB2CAT5E-EXT","BYOD-Box","USB Connector","RCH40"]},{"sku":"FSM-VC-ADAPTER-4 YEAR","models":["USB2CAT5E-EXT","BYOD-Box","USB Connector","RCH40"]},{"sku":"FSM-VC-ADAPTER-5 YEAR","models":["USB2CAT5E-EXT","BYOD-Box","USB Connector","RCH40"]},{"sku":"FSM-VC-CONSOLE-3 YEAR","models":["CTP18","Mtouch II"]},{"sku":"FSM-VC-CONSOLE-4 YEAR","models":["CTP18","Mtouch II"]},{"sku":"FSM-VC-CONSOLE-5 YEAR","models":["CTP18","Mtouch II"]},{"sku":"FSM-VC-MIC-3 YEAR","models":["VCM34","VCM35","VCM36","VCM38","CPW90 package","Mspeaker","MSPEECH"]},{"sku":"FSM-VC-MIC-4 YEAR","models":["VCM34","VCM35","VCM36","VCM38","CPW90 package","Mspeaker","MSPEECH"]},{"sku":"FSM-VC-MIC-5 YEAR","models":["VCM34","VCM35","VCM36","VCM38","CPW90 package","Mspeaker","MSPEECH"]},{"sku":"FSM-VC-MINIPC-3 YEAR","models":["Mcore","MCore pro","MCore-OPS"]},{"sku":"FSM-VC-MINIPC-4 YEAR","models":["Mcore","MCore pro","MCore-OPS"]},{"sku":"FSM-VC-MINIPC-5 YEAR","models":["Mcore","MCore pro","MCore-OPS"]},{"sku":"FSM-VC-SHARING-3 YEAR","models":["WPP20","WPP30","VCH50","VCH51","MSHARE"]},{"sku":"FSM-VC-SHARING-4 YEAR","models":["WPP20","WPP30","VCH50","VCH51","MSHARE"]},{"sku":"FSM-VC-SHARING-5 YEAR","models":["WPP20","WPP30","VCH50","VCH51","MSHARE"]}],"primecare":[{"sku":"Partner PrimeCare for BYOD Room-2 YEAR","hostModels":["UVC40 E2","Smartvision 40","Smartvision 80","UVC86"]},{"sku":"Partner PrimeCare for BYOD Room-3 YEAR","hostModels":["UVC40 E2","Smartvision 40","Smartvision 80","UVC86"]},{"sku":"Partner PrimeCare for BYOD Room-4 YEAR","hostModels":["UVC40 E2","Smartvision 40","Smartvision 80","UVC86"]},{"sku":"Partner PrimeCare for BYOD Room-5 YEAR","hostModels":["UVC40 E2","Smartvision 40","Smartvision 80","UVC86"]},{"sku":"Partner PrimeCare for Meetingbar Mediumn Room-2 YEAR","hostModels":["A30-010","A30-020","A50-010","A50-031"]},{"sku":"Partner PrimeCare for Meetingbar Mediumn Room-3 YEAR","hostModels":["A30-010","A30-020","A50-010","A50-031"]},{"sku":"Partner PrimeCare for Meetingbar Mediumn Room-4 YEAR","hostModels":["A30-010","A30-020","A50-010","A50-031"]},{"sku":"Partner PrimeCare for Meetingbar Mediumn Room-5 YEAR","hostModels":["A30-010","A30-020","A50-010","A50-031"]},{"sku":"Partner PrimeCare for Meetingbar Small Room-2 YEAR","hostModels":["A10-010","A10-031","A20","A25-010","A25-031","DeskVision A24","A40-010","A40-031"]},{"sku":"Partner PrimeCare for Meetingbar Small Room-3 YEAR","hostModels":["A10-010","A10-031","A20","A25-010","A25-031","DeskVision A24","A40-010","A40-031"]},{"sku":"Partner PrimeCare for Meetingbar Small Room-4 YEAR","hostModels":["A10-010","A10-031","A20","A25-010","A25-031","DeskVision A24","A40-010","A40-031"]},{"sku":"Partner PrimeCare for Meetingbar Small Room-5 YEAR","hostModels":["A10-010","A10-031","A20","A25-010","A25-031","DeskVision A24","A40-010","A40-031"]},{"sku":"Partner PrimeCare for Meetingboard Large Room-3 YEAR","hostModels":["MB86-A001","MB86Pro-A02"]},{"sku":"Partner PrimeCare for Meetingboard Large Room-4 YEAR","hostModels":["MB86-A001","MB86Pro-A02"]},{"sku":"Partner PrimeCare for Meetingboard Large Room-5 YEAR","hostModels":["MB86-A001","MB86Pro-A02"]},{"sku":"Partner PrimeCare for Meetingboard Small Room-3 YEAR","hostModels":["MB65-A001","MB65Pro-A02","MB75Pro-A02"]},{"sku":"Partner PrimeCare for Meetingboard Small Room-4 YEAR","hostModels":["MB65-A001","MB65Pro-A02","MB75Pro-A02"]},{"sku":"Partner PrimeCare for Meetingboard Small Room-5 YEAR","hostModels":["MB65-A001","MB65Pro-A02","MB75Pro-A02"]},{"sku":"Partner PrimeCare for MeetingDisplay Large Models-3 YEAR","hostModels":["MeetingDisplay 75","MeetingDisplay 86","MB75C-EDLA"]},{"sku":"Partner PrimeCare for MeetingDisplay Large Models-4 YEAR","hostModels":["MeetingDisplay 75","MeetingDisplay 86","MB75C-EDLA"]},{"sku":"Partner PrimeCare for MeetingDisplay Large Models-5 YEAR","hostModels":["MeetingDisplay 75","MeetingDisplay 86","MB75C-EDLA"]},{"sku":"Partner PrimeCare for MeetingDisplay Small Models-3 YEAR","hostModels":["MeetingDisplay 55","MeetingDisplay 65","MB65C-A02","MB65C-EDLA"]},{"sku":"Partner PrimeCare for MeetingDisplay Small Models-4 YEAR","hostModels":["MeetingDisplay 55","MeetingDisplay 65","MB65C-A02","MB65C-EDLA"]},{"sku":"Partner PrimeCare for MeetingDisplay Small Models-5 YEAR","hostModels":["MeetingDisplay 55","MeetingDisplay 65","MB65C-A02","MB65C-EDLA"]},{"sku":"Partner PrimeCare for MVC/ZVC Extra Large Room-2 YEAR","hostModels":["MVC S90","MVC960","ZVC960","ZVC S90","MVC940","ZVC940","MVC S98"]},{"sku":"Partner PrimeCare for MVC/ZVC Extra Large Room-3 YEAR","hostModels":["MVC S90","MVC960","ZVC960","ZVC S90","MVC940","ZVC940","MVC S98"]},{"sku":"Partner PrimeCare for MVC/ZVC Extra Large Room-4 YEAR","hostModels":["MVC S90","MVC960","ZVC960","ZVC S90","MVC940","ZVC940","MVC S98"]},{"sku":"Partner PrimeCare for MVC/ZVC Extra Large Room-5 YEAR","hostModels":["MVC S90","MVC960","ZVC960","ZVC S90","MVC940","ZVC940","MVC S98"]},{"sku":"Partner PrimeCare for MVC/ZVC Large Room-2 YEAR","hostModels":["MVC860","ZVC860","MVC S80 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Large Room-3 YEAR","hostModels":["MVC860","ZVC860","MVC S80 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Large Room-4 YEAR","hostModels":["MVC860","ZVC860","MVC S80 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Large Room-5 YEAR","hostModels":["MVC860","ZVC860","MVC S80 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Mediumn Room-2 YEAR","hostModels":["MVC640","ZVC640","MVC660","MVC840","ZVC840","MVC S50 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Mediumn Room-3 YEAR","hostModels":["MVC640","ZVC640","MVC660","MVC840","ZVC840","MVC S50 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Mediumn Room-4 YEAR","hostModels":["MVC640","ZVC640","MVC660","MVC840","ZVC840","MVC S50 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Mediumn Room-5 YEAR","hostModels":["MVC640","ZVC640","MVC660","MVC840","ZVC840","MVC S50 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Small Room-2 YEAR","hostModels":["MVC320","MVC340","MVC400","MVC S40 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Small Room-3 YEAR","hostModels":["MVC320","MVC340","MVC400","MVC S40 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Small Room-4 YEAR","hostModels":["MVC320","MVC340","MVC400","MVC S40 series"]},{"sku":"Partner PrimeCare for MVC/ZVC Small Room-5 YEAR","hostModels":["MVC320","MVC340","MVC400","MVC S40 series"]},{"sku":"Partner PrimeCare for ProAV Models-2 YEAR","hostModels":["AP08","CM50"]},{"sku":"Partner PrimeCare for ProAV Models-3 YEAR","hostModels":["AP08","CM50"]},{"sku":"Partner PrimeCare for ProAV Models-4 YEAR","hostModels":["AP08","CM50"]},{"sku":"Partner PrimeCare for ProAV Models-5 YEAR","hostModels":["AP08","CM50"]}],"ymcs":[{"sku":"YMCS-Room-Professional-1 YEAR","hostModels":["Yealink Management Cloud Service-Room-Professional"]},{"sku":"YMCS-Room-Professional-5 YEAR","hostModels":["Yealink Management Cloud Service-Room-Professional"]},{"sku":"YMCS-Room-Professional-4 YEAR","hostModels":["Yealink Management Cloud Service-Room-Professional"]},{"sku":"YMCS-Room-Professional-3 YEAR","hostModels":["Yealink Management Cloud Service-Room-Professional"]},{"sku":"YMCS-Room-Professional-2 YEAR","hostModels":["Yealink Management Cloud Service-Room-Professional"]}]};

let editorActive=false, headerMode="new";
const msHeaderKeys={noprojet:"Project",nprojet:"Project",contact:"Contact",emaildecontact:"Email",distributer:"Distributor",distributeur:"Distributor",distributor:"Distributor",revendeur:"Reseller",ndesupport:"Support",date:"Date",validite:"Validity"};
const msParameters=["clientLevel","roomCount","extraDiscount","msExchange","msClientDiscount","msProjectDiscount"];
const msIds=[...new Set(Object.values(msHeaderKeys).map(key=>"ms"+key)),"msPromotion",...msParameters];
const headerDrafts={new:{},service:{},edit:{}};
$("msDistributor")?.addEventListener("change",()=>{
 const field=$("msDistributor");
 const match=Array.from(field.list?.options||[]).find(o=>o.value.toLowerCase()===field.value.trim().toLowerCase());
 if(match)field.value=match.value;
});
$("msPromotion")?.addEventListener("input",()=>{headerDrafts[headerMode].promotionEdited=true});
const msDateField=$("msDate"),msDatePicker=$("msDatePicker");
$("msDatePickerButton")?.addEventListener("click",()=>{
 if(!msDatePicker)return;
 msDatePicker.value=/^\d{4}-\d{2}-\d{2}$/.test(msDateField?.value||"")?msDateField.value:"";
 if(typeof msDatePicker.showPicker==="function")msDatePicker.showPicker();else msDatePicker.click();
});
if(msDateField){
 msDateField.addEventListener("input",event=>{
  const field=event.currentTarget;
  if(event.isComposing)return;
  if(/^\d{4}$/.test(field.value)&&!event.inputType?.startsWith("delete")){
   field.value+="-";field.setSelectionRange(field.value.length,field.value.length);
  }else if(/^\d{4}-\d{2}$/.test(field.value)&&!event.inputType?.startsWith("delete")){
   field.value+="-";field.setSelectionRange(field.value.length,field.value.length);
  }
  const valid=!field.value||(/^\d{4}-\d{2}-\d{2}$/.test(field.value)&&!Number.isNaN(Date.parse(field.value))&&new Date(field.value).toISOString().slice(0,10)===field.value);
  field.setCustomValidity(valid?"":"请输入有效日期（YYYY-MM-DD）");
  if(msDatePicker&&valid)msDatePicker.value=field.value;
 });
 msDateField.addEventListener("keydown",event=>{
  if(event.key==="ArrowDown"&&msDatePicker){
   event.preventDefault();
   msDatePicker.value=/^\d{4}-\d{2}-\d{2}$/.test(msDateField.value)?msDateField.value:"";
   if(typeof msDatePicker.showPicker==="function")msDatePicker.showPicker();else msDatePicker.click();
  }
 });
}
msDatePicker?.addEventListener("change",()=>{
 if(!msDateField)return;
 msDateField.value=msDatePicker.value;msDateField.setCustomValidity("");
 msDateField.dispatchEvent(new Event("input",{bubbles:true}));
});
function msReadDate(v,ws){
 if(typeof v==="number")v=new Date((ws.workbook.properties.date1904?Date.UTC(1904,0,1):Date.UTC(1899,11,30))+Math.round(v)*86400000);
 if(v instanceof Date)return isNaN(v)?"":v.toISOString().slice(0,10);
 const parts=String(v).trim().split(/[.\/-]/);
 if(parts.length!==3)return "";
 if(parts[2].length===4)parts.reverse();
 return parts.map(x=>x.padStart(2,"0")).join("-");
}
function saveHeaderDraft(){
 const d=headerDrafts[headerMode];
 d.values=Object.fromEntries(msIds.map(id=>[id,$(id)?.value||""]));
}
function showHeader(mode,force=false){
 if(!force&&mode===headerMode)return;
 if(mode!==headerMode)saveHeaderDraft();
 headerMode=mode;
 const d=headerDrafts[mode],imported=mode!=="new";
 if($("msPricingInputs"))$("msPricingInputs").hidden=false;
 for(const id of ["msClientDiscountField","msProjectDiscountField","msImportedHint"])if($(id))$(id).hidden=!imported;
 if(imported&&$("msImportedHint"))$("msImportedHint").textContent=d.loaded?(mode==="edit"?"可修改表头和报价参数。客户折扣随等级更新，项目折扣随房间数更新。":"以下参数来自原报价，导出时保留原值和公式。"):"上传 Devis 后自动读取房间数、客户等级、折扣和汇率。";
 for(const id of msIds){
  const node=$(id);if(!node)continue;
  const value=d.values?.[id]??"";
  if(node.options&&!Array.from(node.options).some(o=>o.value===value)){
   const option=new Option(value||"—",value);option.hidden=true;node.add(option);
  }
  node.value=value;
  node.disabled=mode==="edit"&&d.loaded?d.formulas.has(id):imported&&(msParameters.includes(id)||!!d.locked?.has(id));
 }
 prefillMsFields();
}
function readPricingHeader(ws,values,formulas){
 const labels={
  niveauclient:"clientLevel",clientlevel:"clientLevel",
  remisesmrpniveauclient:"msClientDiscount",remiseniveauclient:"msClientDiscount",
  nombredesallesdereunion:"roomCount",nombredesalles:"roomCount",nbdesallesdereunion:"roomCount",numberofrooms:"roomCount",numberofmeetingrooms:"roomCount",
  remisesmrpniveauprojet:"msProjectDiscount",remiseniveauprojet:"msProjectDiscount",
  autreremisesmrp:"extraDiscount",autreremise:"extraDiscount",
  tauxdechange:"msExchange",exchangerate:"msExchange"
 };
 const refs={clientLevel:"F1",msClientDiscount:"F2",roomCount:"F3",msProjectDiscount:"F4",extraDiscount:"F6",msExchange:"J1"};
 const found=new Set();
 for(let r=1;r<=Math.min(9,ws.rowCount);r++){
  for(let c=3;c<=12;c++){
   const cell=ws.getRow(r).getCell(c);
   if(cell.isMerged&&cell.master.address!==cell.address)continue;
   const id=labels[compactHeaderText(cellVal(cell))];
   if(!id||found.has(id))continue;
   found.add(id);
   let j=c+1;
   while(j<=14&&ws.getRow(r).getCell(j).master.address===cell.address)j++;
   const next=ws.getRow(r).getCell(j);
   const spaced=ws.getRow(r).getCell(j+1);
   refs[id]=(next.value==null&&j===5&&(spaced.value!=null||refs[id]===spaced.address)?spaced:next).address;
  }
 }
 const cells={};
 for(const [id,ref] of Object.entries(refs)){
  const cell=cells[id]=ws.getCell(ref),v=cellVal(cell);
  if(cell.formula&&!id.startsWith("msClient")&&!id.startsWith("msProject"))formulas.add(id);
  values[id]="";
  if(v==null||typeof v==="object")continue;
  const raw=String(v).trim();
  if(id==="clientLevel"){values[id]=raw;continue}
  if(!raw)continue;
  const numeric=Number(raw.replace(/[\s%]/g,"").replace(",","."));
  if(!Number.isFinite(numeric))continue;
  const pct=id.endsWith("Discount");
  const factor=pct&&!raw.includes("%")&&(Math.abs(numeric)<1||String(cell.numFmt).includes("%"))?100:1;
  values[id]=String(+(numeric*factor).toFixed(8));
 }
 const clientFormula=cells.msClientDiscount.formula||"",projectFormula=cells.msProjectDiscount.formula||"";
 if(!values.msClientDiscount&&/Strategy/i.test(clientFormula)&&/Gold/i.test(clientFormula)){
  values.msClientDiscount=String(({strategy:5,gold:4,silver:3,certified:2,smrp:0})[values.clientLevel.toLowerCase()]??"");
 }
 if(!values.msProjectDiscount&&projectFormula.includes(">=50")&&projectFormula.includes(">=20")&&values.roomCount!==""){
  const rooms=Number(values.roomCount);
  values.msProjectDiscount=String(rooms>=50?8:rooms>=20?6:rooms>=10?3:0);
 }
 return refs;
}
function importHeader(mode,ws){
 const formulas=new Set();let refs;
 const d=headerDrafts[mode];
 if(mode===headerMode)saveHeaderDraft();
 const values=d.values||{},locked=new Set();
 if(ws){
  function read(id,ref){
   const cell=ws.getCell(ref),v=cellVal(cell);
   if(cell.value==null||typeof cell.value==="string"&&!cell.value.trim())return;
   if(cell.formula)formulas.add(id);
   if(id!=="msPromotion"||cell.formula)locked.add(id);
   let value=typeof v==="object"&&!(v instanceof Date)?(cell.formula?"="+cell.formula:""):String(v??"").trim();
   if(id==="msDate")value=msReadDate(v,ws)||value;
   if(id!=="msPromotion"||!d.promotionEdited)values[id]=value;
  }
  for(let n=1;n<=Math.min(9,ws.rowCount);n++){
   const key=msHeaderKeys[compactHeaderText(cellVal(ws.getCell("A"+n)))];
   if(key)read("ms"+key,"B"+n);
   if(compactHeaderText(cellVal(ws.getCell("D"+n)))==="politiquepromotionnelleexceptionnelle")read("msPromotion","F"+n);
  }
  refs=readPricingHeader(ws,values,formulas);
 }
 headerDrafts[mode]={refs,formulas,initial:{...values},values:ws?values:{},locked,loaded:!!ws,promotionEdited:!!ws&&d.promotionEdited};
 if(mode===headerMode)showHeader(mode,true);
}

let previousMode="";
let devisWb=null,priceWb=null,devisFileBuffer=null,products=[],devisDataRows=[],serviceTemplateRow=0,matches=[],selectedProducts=[],priceRows=[],currentDevisName="",devisHeaderRow=0;
const API="https://vaqkfjkgyzuvamkfwdzn.supabase.co";
const API_KEY="sb_publishable_yF_OPkoRcrUZp2xxUtF0NA_btoFvxJI";
localStorage.removeItem("yealink_service_devis_price_rows_v1");
async function ownerRequest(method="GET",body,query=""){
 let session;try{session=JSON.parse(localStorage.getItem("france-si-session")||"null")}catch{}
 if(!session?.access_token)throw new Error("请先使用你的邮箱登录 SI 看板。");
 if(session.expires_at<Date.now()/1000+60){
  const refresh=await fetch(API+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:API_KEY,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:session.refresh_token})});
  if(!refresh.ok)throw new Error("登录已过期，请返回看板重新登录。");
  session=await refresh.json();session.expires_at=Date.now()/1000+session.expires_in;localStorage.setItem("france-si-session",JSON.stringify(session));
 }
 const res=await fetch(API+"/functions/v1/service-devis-pricing"+query,{method,headers:{apikey:API_KEY,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
 const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||"价格表操作失败（"+res.status+"）。");return data;
}
async function usageEvent(action){try{await ownerRequest("POST",{action},"?usage=event")}catch(error){console.warn("使用日志记录失败",error)}}
async function refreshPricing(){
 const data=await ownerRequest();priceRows=data.rows||[];
 $("priceName").textContent=$("visiblePriceName").textContent=data.filename||"尚未上传价格表";
 const admin=document.querySelector(".panel[aria-labelledby=priceTitle]");
 admin.hidden=!data.canEditPricing;
 const ready=!!data.filename && priceRows.length>0;
 if(!ready && data.canEditPricing)admin.open=true;
 const quoteTools=$("msQuoteTools");
 if(quoteTools)quoteTools.disabled=!ready;
 if(!ready)$("visiblePriceName").textContent=data.filename?"价格表无有效数据":data.canEditPricing?"尚未上传，请在上方选择并上传 MS 价格表":"尚未上传，请联系管理员上传 MS 价格表";
 $("priceFile").disabled=!!data.filename;$("uploadPriceBtn").disabled=!!data.filename;
 $("deletePriceBtn").disabled=!data.filename;
 renderProducts();
 if(!data.filename){matches=[];$("resultPanel").classList.add("hide")}
}
const priceStatus=(message,error=false)=>{const el=$("priceStatus");el.textContent=message;el.className="status"+(error?" error":"")};
// Start downloading spreadsheet components while permission and pricing requests run.
void loadLibrary("exceljs").catch(()=>{});
void loadLibrary("jszip").catch(()=>{});
prefillMsFields();
renderProducts();
function resellerKey(text){
 return text.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
}
function resellerMatches(names,text){
 const key=resellerKey(text);
 if(!key)return [];
 const hits=new Map();
 for(const group of names){
  const name=typeof group==="string"?group:group.name;
  for(const alias of [name,...(group.aliases||[])]){
   const candidate=resellerKey(alias),index=candidate.indexOf(key);
   if(index<0)continue;
   const score=candidate===key?-1:index;
   if(score<(hits.get(name)??Infinity))hits.set(name,score);
  }
 }
 return [...hits.keys()].sort((a,b)=>hits.get(a)-hits.get(b)||a.localeCompare(b,"fr")).slice(0,12);
}
async function setupResellers(){
 const field=$("msReseller"),list=$("resellerOptions");
 if(!field||!list)return;
 let names=[],items=[],active=-1;
 function close(){
  list.hidden=true;field.setAttribute("aria-expanded","false");field.removeAttribute("aria-activedescendant");active=-1;
 }
 function draw(){
  items=resellerMatches(names,field.value);active=-1;
  field.removeAttribute("aria-activedescendant");
  list.replaceChildren();
  if(!items.length)return close();
  items.forEach((name,i)=>{
   const option=document.createElement("div");
   option.className="product-option";option.id="reseller-"+i;option.setAttribute("role","option");
   option.textContent=name;option.addEventListener("mousedown",e=>e.preventDefault());
   option.addEventListener("click",()=>choose(i));list.appendChild(option);
  });
  list.hidden=false;field.setAttribute("aria-expanded","true");
 }
 function choose(i){field.value=items[i];close();field.dispatchEvent(new Event("change",{bubbles:true}))}
 field.addEventListener("focus",draw);field.addEventListener("input",draw);
 field.addEventListener("blur",close);
 field.addEventListener("keydown",e=>{
  if(e.isComposing)return;
  if(e.key==="Escape")return close();
  if(e.key==="Enter"&&!list.hidden&&active>=0){e.preventDefault();choose(active);return}
  if(!["ArrowDown","ArrowUp"].includes(e.key))return;
  if(list.hidden)draw();
  if(!items.length)return;
  e.preventDefault();
  active=e.key==="ArrowDown"?(active+1)%items.length:active<=0?items.length-1:active-1;
  Array.from(list.children).forEach((node,i)=>{node.classList.toggle("active",i===active);node.setAttribute("aria-selected",String(i===active))});
  field.setAttribute("aria-activedescendant",list.children[active].id);
  list.children[active].scrollIntoView({block:"nearest"});
 });
 try{
  const session=JSON.parse(localStorage.getItem("france-si-session")||"null");
  if(!session?.access_token)return;
  const res=await fetch(API+"/rest/v1/rpc/devis_reseller_groups",{method:"POST",cache:"no-store",headers:{apikey:API_KEY,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json"},body:"{}"});
  if(!res.ok)throw new Error();
  const data=await res.json();
  if(Array.isArray(data))names=data.filter(x=>typeof x?.name==="string"&&Array.isArray(x.aliases));
  if(document.activeElement===field)draw();
 }catch{field.placeholder="客户列表暂不可用，可自行填写"}
}
async function initOwner(){
 try{
  let session=JSON.parse(localStorage.getItem("france-si-session")||"null");
  if(!session?.access_token){location.replace("../");return;}
  const response=await fetch(API+"/functions/v1/access-admin/resolve",{method:"POST",headers:{apikey:API_KEY,Authorization:"Bearer "+session.access_token}});
  const permission=response.ok?await response.json():null;
  if(!permission?.roles?.some(role=>role==="full"||role==="devis"))throw new Error("该账号无权访问 Devis 生成器。");
  if(!permission.isOwner){document.querySelector(".panel[aria-labelledby=priceTitle]").hidden=true;document.querySelector(".back").hidden=true;}
  document.querySelector("main").hidden=false;
  $("devisLogLink").hidden=!permission.isOwner;
  $("websiteAnalyticsLink").hidden=!permission.isOwner;
  try{
   await refreshPricing();
   void setupResellers();
   $("scanBtn").disabled=false;
   priceStatus(priceRows.length?"价格表已从数据库加载。":"请先选择并上传服务价格表 Excel。");
  }catch(e){
   $("visiblePriceName").textContent="读取失败，请刷新重试";
   priceStatus(e.message||"价格表读取失败。",true);
  }
 }catch(e){$("accessError").textContent=e.message;$("accessError").hidden=false}
}
$("logout").addEventListener("click",async()=>{
 let session;try{session=JSON.parse(localStorage.getItem("france-si-session")||"null")}catch{}
 localStorage.removeItem("france-si-session");
 if(session?.access_token)await fetch(API+"/auth/v1/logout?scope=local",{method:"POST",headers:{apikey:API_KEY,Authorization:"Bearer "+session.access_token}}).catch(()=>{});
 location.replace("../");
});
addEventListener("storage",event=>{if(event.key==="france-si-session"&&!event.newValue)location.replace("../")});
initOwner();
$("uploadPriceBtn").addEventListener("click",async()=>{
 const f=$("priceFile").files[0];if(!f){priceStatus("请先选择服务价格表 Excel。",true);return}
 if(f.size>12*1024*1024){priceStatus("Excel 文件过大，请使用小于 12 MB 的价格表。",true);return}
 const button=$("uploadPriceBtn");button.disabled=true;
 try{priceStatus("正在读取价格表…");await loadLibrary("exceljs");const wb=new ExcelJS.Workbook();await wb.xlsx.load(await f.arrayBuffer());
 const amsSheet=wb.worksheets.find(ws=>/^warranty-ams\(new\)$/i.test(ws.name.trim()))||wb.worksheets.find(ws=>/^warranty-ams/i.test(ws.name.trim()));
 const ams=amsSheet&&findHeaderRow(amsSheet,["name of ams","fob(usd)"])?amsSheet:wb.worksheets.find(ws=>findHeaderRow(ws,["name of ams","fob(usd)"]));
 const prime=wb.worksheets.find(ws=>findHeaderRow(ws,["name of primecare","fob(usd)"]));
 const priceSheet=wb.worksheets.find(ws=>ws.name.trim().toLowerCase()==="price");
 if(!ams&&!prime&&!priceSheet)throw new Error("没有找到服务价格表。请上传含有 Name of AMS 或 Name of PrimeCare 及 FOB(USD) 列的 Excel；普通 Devis/Pricelist 模板不能作为服务价格表。");
 const amsRows=ams?readPriceSheet(ams,"AMS"):[],primeRows=prime?readPriceSheet(prime,"PrimeCare"):[],productRows=priceSheet?readProductPriceSheet(priceSheet):[];
 if(amsSheet&&!amsRows.length)throw new Error("检测到 AMS 工作表，但未读取到 AMS SKU。请检查 Name of AMS、FOB(USD)、年限和价格列，价格表未保存。");
 const rows=[...amsRows,...primeRows,...productRows];if(!rows.length)throw new Error("价格表没有有效产品或服务 SKU，请检查产品名称中的年限和价格列。");
 const variants={certified:productRows.filter(x=>x.variant==="certified").length,nonCertified:productRows.filter(x=>x.variant==="non-certified").length};
 const seen=new Map(),ambiguous=[];
 for(const item of productRows){const key=item.sku.toLowerCase()+"|"+item.pn.toLowerCase(),prior=seen.get(key)||[];if(prior.some(x=>x.variant===item.variant&&x.smrp!==item.smrp))ambiguous.push(item.sku);prior.push(item);seen.set(key,prior)}
 if(ambiguous.length)throw new Error("同型号有不同价格但无法区分版本："+[...new Set(ambiguous)].slice(0,8).join("、")+"。请检查 Price 工作表的 Type 列是否标明 certification / non certification，价格表未保存。");
 const variantNote=variants.certified||variants.nonCertified?`，其中认证版 ${variants.certified} 项、非认证版 ${variants.nonCertified} 项`:"";
 priceStatus(`已读取产品 ${productRows.length} 项${variantNote}、AMS ${amsRows.length} 项、PrimeCare ${primeRows.length} 项，正在保存到数据库…`);
 await ownerRequest("POST",{filename:f.name,rows});await refreshPricing();$("priceFile").value="";priceStatus("已保存到数据库："+f.name+`（产品 ${productRows.length} 项${variantNote}、AMS ${amsRows.length} 项、PrimeCare ${primeRows.length} 项）`)
 }catch(e){priceStatus(e.message||String(e),true)}
 finally{button.disabled=!!$("priceName").textContent&&$("priceName").textContent!=="尚未上传价格表"}
});
$("deletePriceBtn").addEventListener("click",async()=>{
 if(!confirm("删除数据库中的当前价格表？删除后才能上传新的 Excel。"))return;
 try{priceStatus("正在从数据库删除…");await ownerRequest("DELETE");await refreshPricing();priceStatus("数据库中的价格表已删除，可以上传新的 Excel。")}
 catch(e){priceStatus(e.message||String(e),true)}
});
const status=(msg,error=false)=>{$("status").textContent=msg;$("status").className="status"+(error?" error":"")};
const norm=v=>String(v??"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const cellVal=c=>{let v=c?.value;if(v&&typeof v==="object"&&"result"in v)v=v.result;if(v&&typeof v==="object"&&Array.isArray(v.richText))return v.richText.map(part=>part.text||"").join("");if(v&&typeof v==="object"&&"text"in v)return v.text;return v};
const num=v=>{if(typeof v==="number")return v;if(v==null||v==="")return 0;const n=Number(String(v).replace(/[,$€\s]/g,""));return Number.isFinite(n)?n:0};
const getSheet=(wb,n)=>wb.worksheets.find(s=>s.name.toLowerCase()===n.toLowerCase());
function colNumber(s){let n=0;for(const ch of s)n=n*26+ch.charCodeAt(0)-64;return n}
function mergedValue(ws,row,col){
 const v=cellVal(ws.getRow(row).getCell(col));if(v!==null&&v!==undefined&&v!=="")return v;
 for(const rg of (ws.model?.merges||[])){const m=String(rg).match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);if(!m)continue;
  const c1=colNumber(m[1]),r1=+m[2],c2=colNumber(m[3]),r2=+m[4];
  if(row>=r1&&row<=r2&&col>=c1&&col<=c2)return cellVal(ws.getRow(r1).getCell(c1));
 }return v;
}
function findDevisHeader(ws){
 let candidate=0,best=0,first=0;
 for(let r=1;r<=Math.min(ws.rowCount,40);r++){
  let score=0;
  const firstText=compactHeaderText(cellVal(ws.getRow(r).getCell(1)));
  if(firstText&&!first)first=r;
  for(let c=1;c<=Math.min(ws.columnCount,40);c++){
   const text=compactHeaderText(cellVal(ws.getRow(r).getCell(c)));
   if(text.includes("nomdumodele"))return r;
   if(/^(quantite|qty|quantity|smrp|msrp|margin)$/.test(text)||/referenceproduit|prixpublic|prixrevendeur|fobstandard|supportyealink|remiserevendeur/.test(text))score++;
  }
  if(score>best){best=score;candidate=r;}
 }
 return candidate||first||1;
}
function isServiceSku(model){
 const text=String(model||"").trim();
 return /(?:^|[- ])(?:AMS|PRIMECARE|FSM)(?:[- ]|$)/i.test(text) ||
        /^YMCS-/i.test(text) ||
        /Partner\s+PrimeCare/i.test(text);
}
function readDevisProducts(ws,header){
 const list=[];devisDataRows=[];serviceTemplateRow=0;
 const cols=getDevisHeaderColumns();
 for(let r=header+1;r<=ws.rowCount;r++){
  const row=ws.getRow(r),model=cellVal(row.getCell(cols.model)),pn=cols.pn?cellVal(row.getCell(cols.pn)):"";
  if(model!==null&&model!==undefined&&String(model).trim()!==""){
   devisDataRows.push(r);
   if(isServiceSku(model)){if(!serviceTemplateRow)serviceTemplateRow=r;continue;}
   list.push({sourceRow:r,model:String(model).replace(/\s*[（(](?:[有无]\s*ProAV Certification|(?:Not )?ProAV Certified)[）)]$/i,"").trim(),pn:String(pn??"").trim(),qty:Math.max(1,Math.floor(cols.qty?num(mergedValue(ws,r,cols.qty))||1:1))});
  }
 }
 return list;
}
function findHeaderRow(ws,needles){
 for(let r=1;r<=Math.min(ws.rowCount,12);r++){
  const vals=ws.getRow(r).values.map(v=>String(v??"").toLowerCase());
  if(needles.every(n=>vals.some(v=>v.includes(n.toLowerCase()))))return r;
 }
 return 0;
}
function readProductPriceSheet(ws){
 const hr=findHeaderRow(ws,["model","part number","fob"]);
 if(!hr)throw new Error("Price 工作表缺少 Model、Part Number 或 FOB 列。");
 const cols={};ws.getRow(hr).eachCell((cell,n)=>{cols[n]=String(cellVal(cell)??"").toLowerCase().replace(/\s+/g," ")});
 const col=(part)=>+Object.keys(cols).find(n=>cols[n].includes(part))||0;
 const model=col("model"),pn=col("part number"),fob=+Object.keys(cols).find(n=>cols[n]==="fob")||0,smrp=+Object.keys(cols).find(n=>cols[n].includes("--smrp"))||col("smrp"),msrp=col("list price"),smrpMargin=col("smrp margin");
 if(!model||!pn||!fob||!smrp||!smrpMargin)throw new Error("Price 表缺少产品名称、PN、FOB、SMRP 或 SMRP margin。");
 const result=[];
 const typeCol=col("type");let currentType="";
 for(let n=hr+1;n<=ws.rowCount;n++){
  const row=ws.getRow(n),name=String(cellVal(row.getCell(model))??"").trim();
  const typeValue=typeCol?String(cellVal(row.getCell(typeCol))??"").trim():"";if(typeValue)currentType=typeValue;
  const variant=/\bnon[\s-]*certification\b/i.test(currentType)?"non-certified":/\bcertification\b/i.test(currentType)?"certified":"";
  if(!name)continue;
  const landedFormula=formulaOf(row.getCell(11))||"";
  const factorMatch=landedFormula.match(/\$?D\$?\d+\s*\*\s*(\d+(?:\.\d+)?)\s*\//i);
  const landedFactor=factorMatch?Number(factorMatch[1]):null;
  result.push({kind:"Product",sku:name,pn:String(cellVal(row.getCell(pn))??"").trim(),fob:num(cellVal(row.getCell(fob))),smrp:num(cellVal(row.getCell(smrp))),msrp:msrp?num(cellVal(row.getCell(msrp))):0,smrpMargin:num(cellVal(row.getCell(smrpMargin))),term:0,...(variant?{variant}:{}),...(landedFactor?{landedFactor}:{})});
 }
 return result;
}
function readPriceSheet(ws,kind){
 const headers=kind==="AMS"?["name of ams","pn","fob(usd)","smrp(euro)","msrp/list price(euro)","model"]:["name of primecare","pn","fob(usd)","smrp(euro)","msrp/list price(euro)","serie"];
 const hr=findHeaderRow(ws,headers);if(!hr)throw new Error(`工作表 ${ws.name} 中找不到完整的价格列标题。`);
 const map={};ws.getRow(hr).eachCell((c,col)=>{const k=String(cellVal(c)??"").trim().toLowerCase();if(k)map[k]=col});
 const findCol=(needle)=>Object.entries(map).find(([k])=>k.includes(needle.toLowerCase()))?.[1];
 const cSku=findCol(kind==="AMS"?"name of ams":"name of primecare"),cPn=findCol("pn"),cFob=findCol("fob(usd)"),cSmrp=findCol("smrp(euro)"),cMsrp=findCol("msrp/list price(euro)"),cModel=findCol(kind==="AMS"?"model":"serie");
 const cPrimeModels=kind==="PrimeCare"?findCol("model"):0;
 const rows=[];let currentSerie="",currentPrimeModels="";
 for(let r=hr+1;r<=ws.rowCount;r++){
  const row=ws.getRow(r),sku=cellVal(row.getCell(cSku));
  if(kind==="PrimeCare"&&cModel){const value=cellVal(row.getCell(cModel));if(value!==null&&value!==undefined&&String(value).trim()){const next=String(value).trim();if(next!==currentSerie)currentPrimeModels="";currentSerie=next;}}
  if(kind==="PrimeCare"&&cPrimeModels){const value=cellVal(row.getCell(cPrimeModels));if(value!==null&&value!==undefined&&String(value).trim())currentPrimeModels=String(value).trim();}
  if(!sku)continue;
  const match=String(sku).match(/-(\d)\s*(?:YEAR|Y)$/i);if(!match)continue;
  rows.push({...(findCol("reseller margin")&&typeof cellVal(row.getCell(findCol("reseller margin")))==="number"?{resellerMargin:cellVal(row.getCell(findCol("reseller margin")))}:{}),sku:String(sku).trim(),pn:String(cellVal(row.getCell(cPn))??""),fob:num(cellVal(row.getCell(cFob))),smrp:num(cellVal(row.getCell(cSmrp))),msrp:num(cellVal(row.getCell(cMsrp))),...(kind==="PrimeCare"?{serie:currentSerie,includedModels:currentPrimeModels}:{}),model:kind==="PrimeCare"&&/single package with peripherals/i.test(currentSerie)?currentPrimeModels||currentSerie:kind==="PrimeCare"?currentSerie:String(cellVal(row.getCell(cModel))??""),term:+match[1],kind});
 }
 return rows;
}
const catalogFor=(kind,sku)=>(SERVICE_CATALOG[kind]||[]).find(x=>norm(x.sku)===norm(sku));
function seriesPrefixMatch(productModel,hostModel){
 const p=norm(productModel),h=String(hostModel??"").trim();
 if(!p||!h)return false;
 // The original catalogue explicitly lists host-model families such as "MVC S80"
 // and "MVC S80 series". Prefix matching is limited to that listed family token:
 // MVC S80-C5U-000 matches MVC S80, but never MVC S98.
 const prefix=norm(h.replace(/\s*series$/i,"").trim());
 return prefix.length>=3&&p.startsWith(prefix);
}
function hostEligible(productModel,hostModels){
 const p=norm(productModel);
 return (hostModels||[]).some(h=>norm(h)===p||seriesPrefixMatch(productModel,h));
}
function primecareSeriesMatches(productModel,serie){
 const model=String(productModel||"").trim(),source=String(serie||"").trim();
 if(!model||!source)return false;
 const names=[norm(model)];
 const board=model.match(/^MB(\d{2})(Pro)?(?:-|$)/i);
 if(board)names.push(norm("MeetingBoard "+board[1]+(board[2]?" Pro":"")));
 const display=model.match(/^MD(\d{2})(?:-|$)/i);
 if(display)names.push(norm("MeetingDisplay "+display[1]));
 const parts=source.split(/[\/;,\n]+/);
 let family="";
 for(const raw of parts){
  let part=raw.replace(/\bseries?\b/gi,"").trim();
  const lead=part.match(/^(MeetingBoard|MeetingDisplay|MVC|ZVC)\b/i);
  if(lead)family=lead[1];
  else if(family&&/^\d{2,3}(?:\s+Pro)?$/i.test(part))part=family+" "+part;
  const token=norm(part);
  if(token.length<3||/^\d+$/.test(token))continue;
  if(names.some(name=>name===token||name.startsWith(token)&&(!/\d$/.test(token)||!/^\d/.test(name[token.length]||""))))return true;
  // "DeskVision A24" in Serie also identifies the shorter quoted model A24.
  const trailing=part.match(/\b(A\d{2})$/i);
  if(trailing&&names.some(name=>name.startsWith(norm(trailing[1]))))return true;
 }
 return false;
}
function eligibleCandidates(product,type){
 if(type==="ams"){
  return priceRows.filter(x=>{
   if(x.kind!=="AMS")return false;
   const catalog=catalogFor("ams",x.sku);
   const allowed=catalog?.models?.length?catalog.models:[x.model];
   return allowed.some(m=>norm(m)===norm(product.model));
  }).sort((a,b)=>a.term-b.term);
 }
 // BYOD packages require manual selection, even when Model lists the accessory.
 return priceRows.filter(x=>x.kind==="PrimeCare"&&!/BYOD/i.test(x.sku)&&
  primecareSeriesMatches(product.model,x.serie||x.model))
  .sort((a,b)=>a.term-b.term||a.sku.localeCompare(b.sku));
}
function preferred(list,term){return list.find(x=>Number(x.term)===Number(term))||list[0]}
function makeMatch(product,term){
 const type=$("serviceType").value,candidates=eligibleCandidates(product,type);
 if(!candidates.length)return null;
 return {product,candidates,selected:preferred(candidates,term),qty:type==="ams"?product.qty:1};
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function money(v){return Number(v||0).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})}
function skuOptions(m){return m.candidates.map((x,i)=>`<option value="${i}" ${x.sku===m.selected.sku?"selected":""}>${escapeHtml(x.sku)}</option>`).join("")}
function quoteRates(){const level=$("clientLevel").value;const client={Strategy:.05,Gold:.04,Silver:.03,Certified:.02,SMRP:0}[level]||0;const rooms=$("roomCount").value===""?null:Math.max(0,Math.floor(Number($("roomCount").value)||0));const project=rooms===null?0:rooms>=50?.08:rooms>=20?.06:rooms>=10?.03:0;const extra=$("extraDiscount").value===""?0:Math.max(0,Number($("extraDiscount").value)||0)/100;return {client,project,extra}}
const percent=v=>Number.isFinite(v)?(v*100).toFixed(1).replace(/\.0$/,"")+"%":"";
function newMsRate(){
 const n=Number($("msExchange")?.value);
 return n>0&&Number.isFinite(n)?n:1.14;
}
function quoteCells(item,service=false){const fob=Number(item.fob)||0,smrp=Number(item.smrp)||0,publicPrice=Number(item.msrp)||0,{client,project,extra}=quoteRates();const support=service?0:(project+extra)*smrp*newMsRate(),special=fob-support;const sourceRate=service&&$("quoteMode").value==="service"&&devisWb?Number(cellVal(getSheet(devisWb,"Devis")?.getCell("J1"))):0;const landed=service?special/(sourceRate>0?sourceRate:($("quoteMode").value==="service"?1.14:newMsRate())):special*(Number(item.landedFactor)>0?Number(item.landedFactor):1.02)/newMsRate();const discount=service?0:client+project+extra,reseller=service?smrp:smrp*(1-discount);return [money(support),percent(fob?support/fob:0),money(special),money(landed),percent(service?(reseller?(reseller-landed)/reseller:0):(Number(item.smrpMargin)||0)+.05-client),service?"":percent(publicPrice?(publicPrice-reseller)/publicPrice:0),percent(discount),money(reseller)]}
function quoteDisplayCells(item,service=false){const values=quoteCells(item,service);return [values[6],values[7],...values.slice(0,6)]}
const productLabel=p=>p.sku+(p.variant==="certified"?"（有 ProAV Certification）":p.variant==="non-certified"?"（无 ProAV Certification）":"");
function clearMatches(){
 $("serviceSearch").value="";showServiceGroups();
 matches=[];products=[];$("resultBody").innerHTML="";$("countTag").textContent="0 项";
}
$("devisFile").addEventListener("change",async()=>{
 importHeader("service",null);
 devisWb=null;devisFileBuffer=null;currentDevisName="";devisHeaderRow=0;
 clearMatches();renderProducts();status("");
 const file=$("devisFile").files[0];if(!file)return;
 try{
  await loadLibrary("exceljs");
  const wb=new ExcelJS.Workbook();await wb.xlsx.load(await file.arrayBuffer());
  if(file!==$("devisFile").files[0])return;
  const sheet=getSheet(wb,"Devis");if(!sheet)throw new Error("客户文件中没有名为 Devis 的工作表。");
  importHeader("service",sheet);
 }catch(e){if(file===$("devisFile").files[0])status(e.message,true)}
});
function exportModelLabel(model){
 return String(model).replace(/\s*[（(]\s*Not\s+ProAV\s+Certified\s*[）)]/gi,"").replace(/\s*[（(]\s*([有无])\s*ProAV\s*Certification\s*[）)]/gi,
  (_,flag)=>flag==="有"?" (ProAV Certified)":"");
}
function translateProductLabels(doc,rows,ws,header,column){
 for(const row of rows){
  const n=Number(row.getAttribute("r"));
  if(n<=header)continue;
  const original=cellVal(ws.getRow(n).getCell(column));
  if(typeof original!=="string"||original===exportModelLabel(original))continue;
  const cell=childrenNS(row,"c").find(c=>c.getAttribute("r")===colLetter(column)+n);
  if(!cell||directChild(cell,"f"))continue;
  editorSetXmlCell(doc,row,column,exportModelLabel(original),"inlineStr");
  childrenNS(row,"c").sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r")))).forEach(c=>row.appendChild(c));
 }
}
function renderProducts(){
 const mode=$("quoteMode").value;

 if(mode!==previousMode){clearMatches();previousMode=mode}
 document.querySelectorAll("[data-quote-mode]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.quoteMode===mode)));
 showHeader(editorActive?"edit":mode==="service"?"service":"new");$("productSection").hidden=mode==="service";$("serviceSection").hidden=mode==="product";$("serviceActions").hidden=mode==="product";$("devisUploadArea").hidden=mode!=="service";$("resetBtn").hidden=mode!=="service";
 $("serviceTypeField").hidden=mode==="product";$("defaultTermField").hidden=mode==="product";$("termHint").hidden=mode==="product";$("primecareByodHint").hidden=mode==="product"||$("serviceType").value!=="primecare";$("scanBtn").hidden=mode==="product";$("resultIntro").hidden=mode==="product";
 $("scanBtn").textContent=mode==="both"?"匹配所选产品的服务":$("serviceType").value==="ams"?"读取 Devis 并匹配服务":"读取 Devis 并匹配 PrimeCare";
 $("optionsSubtitle").textContent=mode==="product"?"搜索产品型号或 PN，调整数量后导出。":mode==="service"?"上传客户 Devis，选择服务类型和年限，再读取匹配。":"先搜索添加产品，再选择服务类型和默认年限并匹配。";
 $("resultTitle").textContent=mode==="product"?"导出产品报价":mode==="service"?"核对服务报价":"核对产品与服务报价";
 $("resultHint").textContent=mode==="service"?"服务行默认沿用原表定价，手动调整 Margin 后按成本重算售价。":"导出使用当前价格表和 Devis 模板；服务默认按 SMRP 报价，修改 Margin 后按成本和毛利率重算售价。";

 $("productBody").innerHTML=selectedProducts.map((p,i)=>`<tr><td class="quote-action"><button data-product-remove="${i}" type="button">删除</button></td><td><select data-product-model="${i}" title="${escapeHtml(productLabel(p))}">${priceRows.map((x,index)=>({x,index})).filter(({x})=>x.kind==="Product").map(({x,index})=>`<option value="${index}" ${x.sku===p.sku&&x.pn===p.pn&&x.variant===p.variant&&x.smrp===p.smrp?"selected":""}>${escapeHtml(productLabel(x))}</option>`).join("")}</select></td><td>${escapeHtml(p.pn)}</td><td><input data-product-qty="${i}" type="number" min="1" step="1" value="${p.qty}"></td>${quoteDisplayCells(p).slice(0,2).map(v=>`<td>${v}</td>`).join("")}<td>${money(p.fob)}</td><td>${money(p.smrp)}</td><td>${money(p.msrp)}</td>${quoteDisplayCells(p).slice(2).map(v=>`<td>${v}</td>`).join("")}</tr>`).join("");
 $("exportBtn").disabled=mode==="service"?!matches.length:!selectedProducts.length;
 if(mode!=="service"&&selectedProducts.length)$("resultPanel").classList.remove("hide");
}
["clientLevel","roomCount","extraDiscount","msExchange"].forEach(id=>$(id)?.addEventListener("input",()=>{if(headerMode==="edit"){editorPricingPreview();editorRender();return}if(id==="roomCount"&&$("serviceType").value==="primecare"&&matches.some(m=>m.included)){clearMatches();status("房间数已调整，请重新匹配服务。")}renderProducts();if(matches.length)refreshResult()}));
document.querySelectorAll("[data-quote-mode]").forEach(button=>button.addEventListener("click",()=>{if(editorActive)setEditorMode(false);$("quoteMode").value=button.dataset.quoteMode;renderProducts();if(button.dataset.quoteMode!=="service")$("productSearch").focus()}));
$("quoteMode").addEventListener("change",renderProducts);
function resetCombinedMatches(){ $("serviceSearch").value="";showServiceGroups();if($("quoteMode").value==="both"&&matches.length){matches=[];$("resultBody").innerHTML="";$("countTag").textContent="0 项";status("产品已更新，请重新匹配服务。")}}
let activeProductIndex=0;
function productCandidates(){
 const query=$("productSearch").value.trim().toLowerCase();
 if(!query)return [];
 const terms=query.split(/\s+/).filter(Boolean);
 return priceRows.filter(x=>x.kind==="Product"&&terms.every(term=>(productLabel(x)+" "+(x.pn||"")).toLowerCase().includes(term))).slice(0,12);
}
function showProductOptions(){
 const items=productCandidates(),panel=$("productOptions"),query=$("productSearch").value.trim();
 activeProductIndex=Math.min(activeProductIndex,Math.max(0,items.length-1));
 panel.hidden=!query||!items.length;$("productSearch").setAttribute("aria-expanded",String(!panel.hidden));
 panel.innerHTML=items.map((x,i)=>`<button type="button" class="product-option ${i===activeProductIndex?"active":""}" role="option" aria-selected="${i===activeProductIndex}" data-product-option="${i}"><span>${escapeHtml(productLabel(x))}</span><small>PN: ${escapeHtml(String(x.pn||""))} · SMRP: ${money(x.smrp)}</small></button>`).join("");
}
function addSearchedProduct(item){
 if(!item){status("未找到匹配产品，请输入型号或 PN 后从列表选择。",true);return;}
 selectedProducts.push({...item,qty:1});resetCombinedMatches();$("productSearch").value="";$("productOptions").hidden=true;$("productSearch").setAttribute("aria-expanded","false");renderProducts();$("resultPanel").classList.remove("hide");status("");
}
$("productSearch").addEventListener("input",()=>{activeProductIndex=0;showProductOptions()});
$("productSearch").addEventListener("keydown",event=>{
 if(event.key==="ArrowDown"||event.key==="ArrowUp"){
  const items=productCandidates();if(!items.length)return;event.preventDefault();
  activeProductIndex=(activeProductIndex+(event.key==="ArrowDown"?1:-1)+items.length)%items.length;showProductOptions();
 }else if(event.key==="Enter"){
  event.preventDefault();const items=productCandidates();
  const exact=items.find(x=>productLabel(x).toLowerCase()===$("productSearch").value.trim().toLowerCase()||x.sku.toLowerCase()===$("productSearch").value.trim().toLowerCase()||String(x.pn||"").toLowerCase()===$("productSearch").value.trim().toLowerCase());
  addSearchedProduct(exact||items[activeProductIndex]);
 }else if(event.key==="Escape"){$("productOptions").hidden=true;$("productSearch").setAttribute("aria-expanded","false")}
});
$("productSearch").addEventListener("focus",showProductOptions);
$("productOptions").addEventListener("mousedown",event=>event.preventDefault());
$("productOptions").addEventListener("click",event=>{const button=event.target.closest("[data-product-option]");if(button)addSearchedProduct(productCandidates()[+button.dataset.productOption])});
document.addEventListener("click",event=>{if(!event.target.closest(".product-search-wrap")){$("productOptions").hidden=true;$("productSearch").setAttribute("aria-expanded","false")}});
$("productBody").addEventListener("change",e=>{
 const i=+(e.target.dataset.productModel??e.target.dataset.productQty);
 if(e.target.dataset.productModel!==undefined){const p=priceRows[Number(e.target.value)];if(p)selectedProducts[i]={...p,qty:selectedProducts[i].qty};}
 if(e.target.dataset.productQty!==undefined)selectedProducts[i].qty=Math.max(1,Math.floor(Number(e.target.value)||1));
 resetCombinedMatches();renderProducts();
});
$("productBody").addEventListener("click",e=>{if(e.target.dataset.productRemove!==undefined){selectedProducts.splice(+e.target.dataset.productRemove,1);resetCombinedMatches();renderProducts();}});
function checkedMargin(item){
 const value=item.serviceMargin;
 if(value!=null&&(!Number.isFinite(value)||value<0||value>=1))throw new Error("服务 Margin 必须大于等于 0% 且小于 100%。");
 return value;
}
function marginState(item,cost,price){
 const fixed=item.serviceMargin??item.fixedMargin;
 return {cost,price:fixed==null?price:cost/(1-fixed),margin:fixed??(price>0?1-cost/price:NaN)};
}
function marginInput(item,key,cost,price){
 const q=marginState(item,cost,price);
 const pct=n=>Number.isFinite(n)?Number((n*100).toFixed(6)):"";
 return '<input type="number" min="0" step="any" style="width:96px;min-width:78px" aria-label="服务 Margin (%) '+key+'" data-service-margin="'+key+'" data-cost-base="'+cost+'" data-price-base="'+price+'" placeholder="'+pct(q.margin)+'" value="'+(item.serviceMargin==null?"":pct(item.serviceMargin))+'">';
}
function bindServiceMargin(id,prefix,rows,lookup,draw){
 const get=id=>document.getElementById(id),box=get(prefix+"Value");
 function parse(input){
  const value=input.valueAsNumber;
  const ok=Number.isFinite(value)&&value>=0&&value<100;
  input.setCustomValidity(ok?"":"请输入 0 至小于 100 的百分数");
  return ok?value/100:NaN;
 }
 function apply(reset){
  const value=reset?null:parse(box);
  if(Number.isNaN(value)){box.reportValidity();return}
  const targets=rows();
  if(!targets.length&&!reset){box.setCustomValidity("请先添加或匹配服务");box.reportValidity();return}
  for(const item of targets)item.serviceMargin=value;
  box.value="";box.setCustomValidity("");draw();
 }
 get(prefix+"Apply").addEventListener("click",()=>apply(false));
 get(prefix+"Reset").addEventListener("click",()=>apply(true));
 box.addEventListener("input",()=>box.setCustomValidity(""));
 box.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();apply(false)}});
 get(id).addEventListener("input",e=>{
  const input=e.target,key=input.dataset.serviceMargin;if(key===undefined)return;
  const item=lookup(+key);if(!item)return;
  input.setCustomValidity("");
  item.serviceMargin=input.value===""&&!input.validity.badInput?null:parse(input);
  const row=input.closest("tr"),base=Number(input.dataset.priceBase);
  const q=marginState(item,Number(input.dataset.costBase),base);
  if(item.serviceMargin==null)input.placeholder=Number.isFinite(q.margin)?(100*q.margin).toFixed(2):"";
  const set=(key,value)=>{const cell=row.querySelector("[data-"+key+"]");if(cell)cell.textContent=value};
  set("sale",Number.isFinite(q.price)?money(q.price):"—");
  set("service-smrp",Number.isFinite(q.price)?money(q.price):"—");
  set("discount",base>0&&Number.isFinite(q.price)?((1-q.price/base)*100).toFixed(2)+"%":"—");
  if(item.followsSale&&item.msrp>0)set("customer",((1-q.price/item.msrp)*100).toFixed(2)+"%");
 });
}
function checkedCost(item){
 const v=item.manualCost;
 if(v!=null&&(!Number.isFinite(v)||v<0))throw new Error("Coût débarqué 必须是不小于零的数字。");
 return v;
}
const overrideTitle="Coût saisi (€)",profitTitle="Marge totale (€)";
function savedCost(formula){
 const match=/^IF\(TRUE,([0-9.eE+-]+),([\s\S]+)\)$/i.exec(formula||"");
 return match&&Number.isFinite(Number(match[1]))?{amount:Number(match[1]),base:match[2]}:null;
}
function originalCost(formula,ref){
 const prefix="IF(ISNUMBER("+ref+"),"+ref+",";
 if(formula?.startsWith(prefix)&&formula.endsWith(")"))return formula.slice(prefix.length,-1);
 return savedCost(formula)?.base??formula;
}
function costFormula(base,amount){
 return amount==null?base:"IF(TRUE,"+amount+","+base+")";
}
function msRate(wb){
 const rate=Number(cellVal(wb&&getSheet(wb,"Devis")?.getCell("J1")));
 return rate>0?rate:wb?1.14:newMsRate();
}
function servicePolicy(row,c){
 if(!row||!c.margin||!c.resellerPrice)return null;
 const price=row.getCell(c.resellerPrice),margin=row.getCell(c.margin);
 const formula=String(price.formula||"").replace(/[\s$]/g,"").toUpperCase();
 if(!new RegExp("(^|[^A-Z])"+colLetter(c.margin)+row.number+"(?![0-9])").test(formula))return null;
 const raw=cellVal(margin);
 const v=typeof raw==="string"&&raw.endsWith("%")?parseFloat(raw)/100:Number(raw);
 if(raw==null||!Number.isFinite(v)||v>=1)throw new Error("第 "+row.number+" 行的 Margin 无法读取，请检查原表。");
 return v;
}
function defaultMargin(ws,header,c){
 if(!ws)return null;
 for(let i=header+1;i<=ws.rowCount;i++){
  const row=ws.getRow(i),model=cellVal(row.getCell(c.model));
  if(model&&isServiceSku(model))return servicePolicy(row,c);
  if(!model&&cellVal(row.getCell(c.support))===0&&servicePolicy(row,c)!=null)return servicePolicy(row,c);
 }
 return null;
}
function customerMargin(item){
 const value=item.resellerMargin??(item.msrp>0?(item.msrp-item.smrp)/item.msrp:null);
 return Number.isFinite(value)?(value*100).toFixed(2)+"%":"—";
}
function readServiceCost(ws,row,c,header){
 const val=n=>n?cellVal(row.getCell(n)):null;
 const numberOr=(v,fallback)=>v!=null&&v!==""&&Number.isFinite(Number(v))?Number(v):fallback;
 const manual=cellVal(ws.getRow(header).getCell(15))===overrideTitle?numberOr(val(15),null):savedCost(c.landed&&row.getCell(c.landed).formula)?.amount??null;
 const fob=numberOr(val(c.specialFob),numberOr(val(c.fob),NaN)-numberOr(val(c.support),0));
 const rate=Number(cellVal(ws.getCell("J1")))||1.14;
 const formula=c.discountPublic?String(row.getCell(c.discountPublic).formula||"").replace(/[\s$]/g,"").toUpperCase():"";
 const followsSale=formula.includes(colLetter(c.resellerPrice)+row.number);
 const originalMargin=numberOr(val(c.discountPublic),null);
 const landedFormula=String(c.landed&&row.getCell(c.landed).formula||"").replace(/[ $]/g,"");
 const convertedFob=/^[A-Z]+\d+\/(J1|1\.140*)$/i.test(landedFormula)?fob:null;
 return {convertedFob,followsSale,resellerMargin:originalMargin,fixedMargin:servicePolicy(row,c),msrp:numberOr(val(c.msrp),NaN),smrp:numberOr(val(c.smrp),NaN),manualCost:manual,price:numberOr(val(c.resellerPrice),numberOr(val(c.smrp),NaN)),baseCost:manual==null?numberOr(val(c.landed),fob/rate):fob/rate};
}
function editorMarginCells(item){
 if(!item.sourceRow)item.fixedMargin=defaultMargin(getSheet(editorWb,"Devis"),editorHeader,editorCols);
 const price=item.price??Number(item.catalog?.smrp);
 const rate=Number(editedPricing().msExchange)||msRate(editorWb);
 const cost=item.manualCost??(item.convertedFob!=null&&rate>0?item.convertedFob/rate:item.baseCost)??Number(item.catalog?.fob)/rate;
 const q=marginState(item,cost,price);
 return '<td>'+marginInput(item,item.id,cost,price)+'</td><td data-sale>'+(Number.isFinite(q.price)?money(q.price):"—")+'</td><td>'+(Number.isFinite(cost)?money(cost):"—")+'</td>';
}
bindServiceMargin("resultBody","quoteMargin",()=>matches,i=>matches[i],refreshResult);
bindServiceMargin("editorServiceRows","editMargin",()=>editorItems.filter(x=>!x.deleted&&x.type==="Service"),i=>editorItems.find(x=>x.id===i),editorRender);
function msXmlCost(doc,rows,header,row,item,c){
 const n=Number(row.getAttribute("r")),h=rows.find(x=>Number(x.getAttribute("r"))===header);
 const ws=getSheet(item.selected?devisWb:editorWb,"Devis");
 const amount=checkedCost(item);
 if(!h||!c.landed||!c.resellerPrice||!c.qty||!c.margin)throw new Error("缺少成本、毛利率、数量或经销价列");
 const find=(r,k)=>childrenNS(r,"c").find(x=>x.getAttribute("r")===colLetter(k)+r.getAttribute("r"));
 const sort=r=>childrenNS(r,"c").sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r")))).forEach(x=>r.appendChild(x));
 const label=k=>colLetter(k)+n,price=label(c.resellerPrice),cost=label(c.landed);
 const f=directChild(find(row,c.landed)||{},"f")?.textContent;
 const base=originalCost(f,"O"+n)||((c.specialFob?label(c.specialFob):label(c.fob))+(Number(cellVal(ws.getCell("J1")))>0?"/$J$1":"/1.14"));
 if(item.sourceRow&&!directChild(find(row,c.resellerPrice)||{},"f")&&!directChild(find(row,c.resellerPrice)||{},"v")&&c.smrp)editorSetXmlFormula(doc,row,c.resellerPrice,label(c.smrp));
 if(amount!=null||base!==f){
  const override=amount??(!f&&item.sourceRow&&Number.isFinite(item.baseCost)?item.baseCost:null);
  editorSetXmlFormula(doc,row,c.landed,costFormula(base,override));
 }
 const fixed=checkedMargin(item)??(item.sourceRow?item.fixedMargin:defaultMargin(ws,header,c));
 if(fixed!=null){
  if(!item.sourceRow||item.serviceMargin!=null){
   editorSetXmlCell(doc,row,c.margin,fixed);
   editorSetXmlFormula(doc,row,c.resellerPrice,cost+"/(1-"+label(c.margin)+")");
  }
 }else if(!directChild(find(row,c.margin)||{},"f"))editorSetXmlFormula(doc,row,c.margin,"IFERROR(("+price+"-"+cost+")/"+price+",0)");
 if(c.discountPublic&&c.msrp&&c.smrp&&!find(row,c.discountPublic)?.children.length){
  editorSetXmlFormula(doc,row,c.discountPublic,"IFERROR(("+label(c.msrp)+"-"+label(c.smrp)+")/"+label(c.msrp)+",0)");
 }
 if(item.sourceRow){
  for(const k of [c.resellerPrice,c.margin,c.discountSmrp,c.discountPublic]){
   const cell=k&&find(row,k);
   if(cell&&directChild(cell,"f")&&(item.serviceMargin!=null||amount!=null||base!==f))directChild(cell,"v")?.remove();
  }
 }
 sort(row);
}
function removeLegacyExtras(doc,ws,header,cols){
 const h=ws.getRow(header);
 if(cellVal(h.getCell(15))!==overrideTitle||cellVal(h.getCell(16))!==profitTitle)return;
 for(const row of childrenNS(doc,"row")){
  const n=Number(row.getAttribute("r"));if(n<header)continue;
  for(const cell of childrenNS(row,"c")){
   const col=colLetterFromRef(cell.getAttribute("r"));
   if(col==="O"||col==="P"){cell.remove();continue}
   const f=directChild(cell,"f");
   if(f&&col===colLetter(cols.landed)&&f.textContent.startsWith("IF(ISNUMBER(O"+n+"),O"+n+",")){
    const amount=cellVal(ws.getRow(n).getCell(15));
    f.textContent=costFormula(originalCost(f.textContent,"O"+n),amount==null?null:checkedCost({manualCost:Number(amount)}));
   }
  }
 }
 const dim=childrenNS(doc,"dimension")[0];
 if(dim)dim.setAttribute("ref",dim.getAttribute("ref").replace(/:P(\d+)$/,":N$1"));
}
function refreshResult(){
 const body=$("resultBody");body.innerHTML="";
 $("resultHead").innerHTML="<tr><th>操作</th><th>对应产品</th><th title=\"Nom du modèle（可切换期限）\" aria-label=\"Nom du modèle（可切换期限）\">Service SKU</th><th title=\"Référence produit\" aria-label=\"Référence produit\">Réf. produit</th><th>Quantité</th><th title=\"Remise revendeur Base sur SMRP\" aria-label=\"Remise revendeur Base sur SMRP\">Remise SMRP</th><th>Prix revendeur</th><th>FOB standard</th><th>SMRP</th><th>Prix Public</th><th title=\"Support Yealink\" aria-label=\"Support Yealink\">Support YL</th><th title=\"% de soutien Yealink\" aria-label=\"% de soutien Yealink\">Soutien YL %</th><th>Special FOB</th><th>Coût débarqué</th><th>Margin (%)</th><th title=\"Remise revendeur Base sur Prix Public\" aria-label=\"Remise revendeur Base sur Prix Public\">Remise Prix Public</th></tr>";
 $("resultPanel").classList.remove("hide");$("countTag").textContent=`${matches.length} 项`;
 $("exportBtn").disabled=matches.length===0;
 matches.forEach((m,i)=>{
  const imported=$("quoteMode").value==="service"&&devisWb;
  m.fixedMargin=imported?defaultMargin(getSheet(devisWb,"Devis"),devisHeaderRow,getDevisHeaderColumns()):null;
  const cost=m.selected.fob/msRate(imported||null),price=Number(m.selected.smrp);
  const q=marginState(m,cost,price);
  const tr=document.createElement("tr");
  tr.innerHTML=`<td class="quote-action"><button type="button" class="remove-row" data-i="${i}" style="background:#b83b36;padding:7px 10px">删除</button></td><td>${escapeHtml(m.product.model)}${m.included?.length?"<br><small>已含："+escapeHtml(m.included.join("、"))+"</small>":""}</td>
   <td><select class="sku-choice" data-i="${i}" title="${escapeHtml(m.selected.sku)}">${skuOptions(m)}</select></td>
   <td class="service-pn">${escapeHtml(m.selected.pn)}</td>
   <td><input class="service-qty" data-i="${i}" type="number" min="1" step="1" value="${m.qty}"></td><td data-discount>${percent(1-q.price/price)}</td><td data-sale>${money(q.price)}</td>
   <td class="fob">${money(m.selected.fob)}</td><td class="smrp">${money(price)}</td><td class="msrp">${money(m.selected.msrp)}</td>
   <td>${money(0)}</td><td>0%</td><td>${money(m.selected.fob)}</td><td>${money(cost)}</td><td>${marginInput(m,i,cost,price)}</td><td>${customerMargin(m.selected)}</td>`;
  body.appendChild(tr);
 });
 renderProducts();
 const searchRows=editorCatalog("Service");
 showServiceGroups();
 $("serviceSearch").disabled=!searchRows.length;
 $("addRowBtn").disabled=!searchRows.length;
 document.querySelectorAll(".sku-choice").forEach(el=>el.addEventListener("change",e=>{
  const m=matches[+e.target.dataset.i];m.selected=m.candidates[+e.target.value];refreshResult();
 }));
 document.querySelectorAll(".service-qty").forEach(el=>el.addEventListener("change",e=>{const m=matches[+e.target.dataset.i];m.qty=Math.max(1,Math.floor(num(e.target.value)||1));e.target.value=m.qty;refreshResult()}));
 document.querySelectorAll(".remove-row").forEach(el=>el.addEventListener("click",e=>{matches.splice(+e.target.dataset.i,1);refreshResult()}));
}
// 20261112 Partner PrimeCare, columns I/J. Older uploads retained only Serie.
const legacyPrimeModels={
 "Single package with peripherals": "UVC34/UVC40/UVC84/UVC85/UVC86/SmartVision 40/SmartVision 80/AVHUB/UVC30/Roomcast/WPP20/WPP30/PA20/VCM34/VCM35/VCM36-W/VCM38/CPW65/CPW90/CP50/MSpeaker II/MSpeaker Pro/RoomSensor/RoomCast/VCR20/BYOD-BOX/Room Panel/Room Panel Plus/CM20/CS10/Room Panel E2/Room Panel Plus E2",
 "A30/A50 series": "WPP20/WPP30/VCH51/VCM34/VCM35/VCM36-W/VCM38/CPW90/CTP18/VCR11/VCR20/Room Panel/Room Panel Plus/CM20/CS10/PA20/Room Panel E2/Room Panel Plus E2",
 "A10/A20/A25/DeskVision A24/A40 series": "WPP30/PA20/VCH51/VCM35/VCM36-W/VCM38/CTP25/VCR11/Room Panel/Room Panel Plus/CM20/CS10/Room Panel E2/Room Panel Plus E2",
 "MeetingBoard 86/86 Pro": "WPP20/WPP30/VCH51/VCM35/VCM36-W/CTP18/CTP25/MB-CAM-6X/12X/MCore OPS/Room Panel/Room Panel Plus/CM20/CS10/PA20/Room Panel E2/Room Panel Plus E2",
 "MeetingBoard 65/65 Pro/75 Pro": "WPP20/WPP30/VCH51/VCM35/VCM36-W/CTP18/CTP25/MB-CAM-6X/12X/MCore OPS/Room Panel/Room Panel Plus/CM20/CS10/PA20/Room Panel E2/Room Panel Plus E2",
 "MeetingDisplay 75/86 / MB75C-EDLA": "PA20/WPP30/RoomCast E2/Mspeaker II/MB-Remote / VCH51 series",
 "MeetingDisplay 55/65 / MB65C-A02 / MB65C-EDLA": "PA20/WPP30/RoomCast E2/Mspeaker II/MB-Remote / VCH51 series",
 "MVC S90/960/ZVC960/ZVC S90/MVC940/ZVC940/MVC S98": "Mcore Pro/MCore 4/ MTouch Plus/Mtouch E2/SmartVision 80/UVC86/Avhub/UVC30/PA20/WPP30/VCM35/VCM36-W/CPW65/MSpeaker II/MSpeaker Pro/Mtouch E2/Mtouch Plus EXT/RoomSensor/VCR20/MVC-BYOD-Extender/Room Panel/Room Panel Plus/CM20/CS10/Room Panel E2/Room Panel Plus E2/RCH40/Mshare/RoomCast",
 "MVC860/ZVC860/MVC S80 series": "Mcore Pro/MCore 4/ MTouch Plus/Mtouch E2/SmartVision 80/UVC86/UVC30/PA20/WPP30/VCM35/VCM36-W/CPW65/MSpeaker II/MSpeaker Pro/Mtouch E2/Mtouch Plus EXT/RoomSensor/VCR20/MVC-BYOD-Extender/Room Panel/Room Panel Plus/CM20/CS10/Room Panel E2/Room Panel Plus E2/RCH40/Mshare/RoomCast",
 "MVC640/ZVC640/MVC660/MVC840/ZVC840/MVC S50 series": "Mcore Pro/MCore 4/ MTouch Plus/Mtouch E2/A50/UVC86/UVC84/UVC30/PA20/WPP30/VCM35/VCM36-W/CPW65/MSpeaker II/MSpeaker Pro/Mtouch E2/Mtouch Plus EXT/RoomSensor/VCR20/MVC-BYOD-Extender/Room Panel/Room Panel Plus/CM20/CS10/Room Panel E2/Room Panel Plus E2/RCH40/Mshare/RoomCast",
 "MVC320/MVC340/MVC400/MVC S40 series": "Mcore Pro/MCore 4/ MTouch Plus/Mtouch E2/Smartvision 40/UVC34/UVC40 E2/UVC30/WPP20/WPP30/VCR20/MVC-BYOD-Extender/Room Panel/Room Panel Plus/VCM34/VCM38/CPW90/Mtouch Plus/CM20/CS10/PA20/Mtower/Room Panel E2/Room Panel Plus E2/Roomsensor/RCH40/Mshare/RoomCast",
 "AP08": "CM50/CS10-D/AVBridge/DE300/EN300/CT200/CT300/RCH40 E2/RCH80/RCH240/YPS20"
};
function primeKey(p){
 return norm(String(p.model).replace(/[（(][^()（）]*ProAV[^()（）]*[）)]/gi,""));
}
function primeIncludes(row,p){
 const key=primeKey(p);
 const list=row.includedModels??legacyPrimeModels[row.model]??"";
 const tokens=new Set(list.split(/[,，;；、+|\n/]+/).map(v=>norm(v.replace(/series$/i,""))));
 if(!key)return false;
 if(tokens.has(key))return true;
 if(key==="MBCAM12X"&&tokens.has("MBCAM6X")&&tokens.has("12X"))return true;
 if(key==="RCH40E2"&&tokens.has("RCH40"))return true;
 if(key==="CS10D"&&tokens.has("CS10"))return true;
 // Binding notes: extra-large example includes UVC84, MVC supports MTouch II.
 return (key==="UVC84"&&/Extra Large/i.test(row.sku))||
  (key==="MTOUCHII"&&/MVC/i.test(row.sku));
}
function primePlan(items,term,rooms){
 const qty=p=>Math.max(1,Number(p.qty)||1);
 const systems=items.filter(p=>/^(MVC|ZVC)S?\d/.test(primeKey(p)));
 const cameras=items.filter(p=>/^(UVC\d|SMARTVISION\d)/.test(primeKey(p))).reduce((n,p)=>n+qty(p),0);
 const special=systems.length&&(cameras>1||items.some(p=>primeKey(p)==="AVHUB"));
 const shared=rooms>1||systems.reduce((n,p)=>n+qty(p),0)>1;
 const warnings=[],pending=[],lines=[];
 if(shared)warnings.push("多会议室请分房核对配件归属及授权数量");
 const hosts=items.map(product=>{
  let candidates=eligibleCandidates(product,"primecare");
  if(special&&systems.includes(product)){
   if(!shared)candidates=priceRows.filter(x=>x.kind==="PrimeCare"&&/MVC.*Extra Large/i.test(x.sku)).sort((a,b)=>a.term-b.term);
   else if(!candidates.some(x=>/Extra Large/i.test(x.sku))){
    warnings.push("请分房确认 AVHub／多摄像头的 Extra Large 授权");candidates=[];
   }
  }
  if(!candidates.length)return null;
  const selected=preferred(candidates,term);
  return {product,candidates,selected,qty:qty(product),included:[]};
 }).filter(Boolean);
 const rank=m=>/ProAV/i.test(m.selected.sku)?0:/MVC/i.test(m.selected.sku)?1:2;
 hosts.sort((a,b)=>rank(a)-rank(b));
 const label=p=>p.model+(qty(p)>1?" × "+qty(p):"");
 for(const h of hosts){
  const parent=!shared&&lines.find(m=>primeIncludes(m.selected,h.product));
  if(parent)parent.included.push(label(h.product));
  else lines.push(h);
 }
 const main=new Set(hosts.map(h=>h.product));
 for(const p of items){
  if(main.has(p))continue;
  const owner=lines.find(m=>primeIncludes(m.selected,p));
  if(owner)owner.included.push(label(p));
  else pending.push(label(p));
 }
 if(pending.length)warnings.push("未匹配，请人工核对（BYOD 需手动添加）："+pending.join("、"));
 return {lines,warnings};
}
function runMatch(){
 const term=+$("defaultTerm").value;
 let warnings=[];
 if($("serviceType").value==="primecare"){
  const plan=primePlan(products,term,+$("roomCount").value);
  matches=plan.lines;warnings=plan.warnings;
 }else{
  matches=products.map(p=>makeMatch(p,term)).filter(Boolean);
  if(products.length>matches.length)warnings.push("未匹配 "+(products.length-matches.length)+" 项");
 }
 refreshResult();
 const changed=matches.filter(m=>Number(m.selected.term)!==term);
 if(changed.length)warnings.push("请核对替代年限："+changed.map(m=>m.product.model+" → "+m.selected.sku).join("、"));
 status("读取 "+products.length+" 个产品，匹配到 "+matches.length+" 项服务。"+warnings.join("。"),!!warnings.length);
}
$("serviceType").addEventListener("change",()=>{
 $("defaultTerm").innerHTML=($("serviceType").value==="ams"?[1,2,3]:[2,3,4,5]).map(n=>`<option value="${n}">${n} 年</option>`).join("");
 $("termHint").textContent=$("serviceType").value==="ams"?"AMS 根据 Devis 产品型号自动匹配，可逐行调整 1/2/3 年。":"PrimeCare 按 Serie 匹配主机，按 Model 核对已含配件。多会议室请分房核对，BYOD 手动添加。";
 $("primecareByodHint").hidden=$("quoteMode").value==="product"||$("serviceType").value!=="primecare";
 $("scanBtn").textContent=$("serviceType").value==="ams"?"读取 Devis 并匹配服务":"读取 Devis 并匹配 PrimeCare";
 clearMatches();$("resultPanel").classList.add("hide");renderProducts();
});
$("scanBtn").addEventListener("click",async()=>{
 try{
  await loadLibrary("exceljs");
  if($("quoteMode").value==="both"){
   if(!selectedProducts.length)throw new Error("请先添加产品。");
   products=selectedProducts.map(p=>({model:p.sku,pn:p.pn,qty:p.qty}));
   runMatch();return;
  }
  const df=$("devisFile").files[0];if(!df)throw new Error("请上传客户 Devis。");
  status($("serviceType").value==="ams"?"正在读取 Devis，并使用数据库价格表匹配…":"正在读取 Devis 并按 Serie 匹配 PrimeCare…");
  const wb=new ExcelJS.Workbook(),buf=await df.arrayBuffer();
  await wb.xlsx.load(buf);if(df!==$("devisFile").files[0]||$("quoteMode").value!=="service")return;
  devisWb=wb;devisFileBuffer=buf;currentDevisName=df.name;
  if(!priceRows.length)throw new Error("请先上传价格表 Excel 到数据库。");
  const ws=getSheet(devisWb,"Devis");if(!ws)throw new Error("客户文件中没有名为 Devis 的工作表。");
  devisHeaderRow=findDevisHeader(ws);importHeader("service",ws);products=readDevisProducts(ws,devisHeaderRow);
  if(!products.length&&$("serviceType").value==="ams"&&$("quoteMode").value!=="product")throw new Error("Devis 中没有读取到产品型号。");
  runMatch();
 }catch(e){status(e.message||String(e),true)}
});
function serviceLabel(x){return x.pn ? x.sku+" · PN "+x.pn : x.sku}
const searchAmsModels=new Map(SERVICE_CATALOG.ams.map(x=>[norm(x.sku),x.models]));
function serviceHits(rows,query){
 const raw=query.trim(),q=raw.toLowerCase(),key=norm(raw);
 if(!raw)return [];
 const exact=rows.filter(x=>[serviceLabel(x),x.sku,x.pn].some(v=>String(v??"").toLowerCase()===q));
 if(exact.length)return exact.map(x=>({x,label:serviceLabel(x),score:0}));
 const products=priceRows.filter(p=>p.kind==="Product"&&key&&(norm(p.pn)===key||primeKey({model:p.sku}).startsWith(key)));
 const models=[...new Set(products.map(p=>String(p.sku).replace(/[（(][^()（）]*ProAV[^()（）]*[）)]/gi,"").trim()))];
 if(key&&!models.length&&!/^\d+$/.test(key))models.push(raw);
 const hits=[];
 for(const x of rows){
  const ams=x.kind==="AMS",byod=/BYOD/i.test(x.sku);
  const serie=x.serie||x.model||"";
  const list=ams?[x.model,...(searchAmsModels.get(norm(x.sku))||[])]:String(x.includedModels??(byod?x.model:legacyPrimeModels[x.model])??"").split(/[,，;；、+|\n/]/);
  const tokens=list.filter(Boolean).map(v=>String(v).trim());
  const direct=models.find(m=>ams?tokens.some(v=>norm(v)===norm(m)):!byod&&primecareSeriesMatches(m,serie));
  const accessory=!ams&&models.find(m=>tokens.some(v=>norm(v)===norm(m))||(norm(m)!=="CS10D"&&primeIncludes(x,{model:m})));
  const prefix=key&&tokens.find(v=>norm(v).startsWith(key));
  const model=direct||accessory||prefix;
  const name=serviceLabel(x).toLowerCase();
  if(!model&&!name.includes(q)&&!(key&&norm(x.sku).includes(key)&&key.length>=4)&&!(key&&!ams&&norm(serie).startsWith(key)))continue;
  const reason=direct?(ams?"AMS":"主机"):byod?"BYOD 手动核对":model&&!ams?"配件 · "+(serie.length<=22?serie:"需配套主机"):"";
  const label=model?[model,reason,serviceLabel(x)].filter(Boolean).join(" ｜ "):serviceLabel(x);
  const score=/ProAV/i.test(x.sku)&&accessory?0:direct?0:accessory||prefix?(byod?4:tokens.some(v=>norm(v)===norm(model))?1:3):5;
  hits.push({x,label,score});
 }
 return hits.sort((a,b)=>a.score-b.score||(a.x.term-(a.x.kind==="PrimeCare"?1:0))-(b.x.term-(b.x.kind==="PrimeCare"?1:0))||b.x.kind.localeCompare(a.x.kind)||a.x.sku.localeCompare(b.x.sku));
}
function serviceChoices(rows,query){
 const value=query.split(" ｜ ").pop().trim();
 return serviceHits(rows,value).map(hit=>hit.x);
}
function serviceFamily(x){return x.kind+":"+x.sku.replace(/-\d\s*(?:YEAR|Y)$/i,"").trim().toLowerCase()}
function serviceCondition(x,compact=false){
 if(x.kind==="AMS")return "适用型号 "+(x.model||x.sku.replace(/-AMS.*$/i,""));
 if(/BYOD/i.test(x.sku))return "仅限 BYOD 外设，不含 MCore 套件";
 const serie=String(x.serie||x.model||"").trim().replace(/^MVC S90\/960\//i,"MVC S90/MVC960/");
 if(compact&&/MVC/i.test(x.sku)&&serie){
  const short=serie.replace(/MVC(\d+)\/ZVC\1/g,"MVC/ZVC $1").replace(/MVC S90\/MVC\/ZVC 960\/ZVC S90/,"MVC/ZVC S90、960").replace(/ series/gi,"");
  return short+(/Extra Large/i.test(x.sku)?" 或 MVC 配 AVHub／多摄像头":"（无 AVHub、非多摄）");
 }
 const base=serie?"适用主机 "+serie:"请核对价格表 Serie";
 if(/MVC.*Extra Large/i.test(x.sku))return base+"，或 MVC 配 AVHub／多摄像头";
 if(/MVC/i.test(x.sku))return base+"（配 AVHub／多摄像头选 Extra Large）";
 return base;
}
function serviceGroups(query,items,existing,term,rooms){
 const rows=editorCatalog("Service"),key=norm(query);
 const plan=primePlan(items,term,rooms);
 const targets=items.filter(p=>key&&(primeKey(p).startsWith(key)||norm(p.pn)===key));
 const narrowed=key.length>=2&&targets.length===1&&primeKey(targets[0])!==key&&!rows.some(x=>norm(x.pn)===key||norm(x.sku)===key);
 const hits=serviceHits(rows,narrowed?primeKey(targets[0]):query);
 const grouped=new Map();
 for(const {x} of hits){
  const id=serviceFamily(x);
  if(!grouped.has(id))grouped.set(id,[]);
  grouped.get(id).push(x);
 }
 // Use the planned license for an accessory even when the sheet names only its family.
 for(const line of plan.lines){
  if(!targets.some(p=>p===line.product||primeIncludes(line.selected,p)))continue;
  const id=serviceFamily(line.selected);
  if(!grouped.has(id))grouped.set(id,line.candidates.filter(x=>serviceFamily(x)===id));
 }
 const groups=[];
 for(const [id,options] of grouped){
  options.sort((a,b)=>a.term-b.term);
  const x=preferred(options,term),prime=x.kind==="PrimeCare";
  const host=plan.lines.find(m=>serviceFamily(m.selected)===id);
  const active=existing.find(e=>serviceFamily(e)===id);
  const accessory=host&&targets.find(p=>p!==host.product&&primeIncludes(host.selected,p));
  const manual=/BYOD/i.test(x.sku);
  const explicit=options.some(o=>[o.pn,o.sku,serviceLabel(o)].some(v=>String(v).toLowerCase()===query.toLowerCase()));
  const other=prime&&!host&&!explicit&&(items.length>0||manual)&&!(/ProAV/i.test(x.sku)&&!manual);
  const title=x.sku.replace(/-\d\s*(?:YEAR|Y)$/i,"").replace(/^Partner PrimeCare for /i,"PrimeCare · ").replace(/-AMS$/i," · AMS");
  let note=prime?(host?"当前主机 "+host.product.model:serviceCondition(x)):"按产品单独购买";
  if(accessory)note=accessory.model+" 随 "+host.product.model+" 覆盖";
  if(prime&&!host&&!manual&&items.length)note+=" · 当前未匹配，请核对";
  if(active)note+=" · 已添加 "+active.term+" 年，请在原行核对数量";
  groups.push({options,x,title,note,active,rank:explicit?0:host?1:!prime?2:other||manual?4:3});
 }
 return groups.sort((a,b)=>a.rank-b.rank);
}
function closeServicePopup(panel){
 if(panel.hidePopover&&panel.matches(":popover-open"))panel.hidePopover();
 panel.hidden=true;
 $(panel.id==="serviceGroups"?"serviceSearch":"editorServiceSku").setAttribute("aria-expanded","false");
}
function positionServicePopup(input,panel){
 if(panel.hidden)return;
 const r=input.getBoundingClientRect(),v=window.visualViewport;
 const left=v?.offsetLeft||0,top=v?.offsetTop||0,w=v?.width||innerWidth,h=v?.height||innerHeight;
 if(!r.width||r.bottom<top||r.top>top+h){closeServicePopup(panel);return}
 const width=Math.min(w-20,Math.max(610,Math.min(830,r.width)));
 const above=r.top-top-14,below=top+h-r.bottom-14;
 panel.style.width=width+"px";
 panel.style.left=Math.max(left+10,Math.min(r.left,left+w-width-10))+"px";
 const up=below<Math.min(390,panel.scrollHeight+4)&&above>below;
 panel.style.maxHeight=Math.max(0,Math.min(390,up?above:below))+"px";
 panel.style.top=(up?r.top-panel.offsetHeight-5:r.bottom+5)+"px";
}
function openServicePopup(input,panel){
 if(input!==document.activeElement&&!panel.contains(document.activeElement)){closeServicePopup(panel);return}
 panel.hidden=false;
 if(panel.showPopover&&!panel.matches(":popover-open"))panel.showPopover();
 input.setAttribute("aria-expanded","true");
 panel.scrollTop=0;
 positionServicePopup(input,panel);
}
function showServiceGroups(edit=false){
 const input=$(edit?"editorServiceSku":"serviceSearch"),panel=$(edit?"editorServiceGroups":"serviceGroups");
 const q=input.value.trim();
 panel.replaceChildren();
 if(!q){closeServicePopup(panel);return}
 const current=edit?editorItems.filter(i=>!i.deleted):[];
 const items=edit?current.filter(i=>i.type==="Product").map(i=>({model:i.catalog?.sku||i.model,pn:i.pn,qty:i.qty})):
  $("quoteMode").value==="both"?selectedProducts.map(i=>({model:i.sku,pn:i.pn,qty:i.qty})):products;
 const existing=edit?current.filter(i=>i.type==="Service").map(i=>i.catalog||priceRows.find(x=>x.kind!=="Product"&&x.pn&&x.pn===i.pn)).filter(Boolean):matches.map(m=>m.selected);
 const groups=serviceGroups(q,items,existing,edit?2:+$("defaultTerm").value,+$("roomCount").value);
 const extra=[];
 if(!groups.length){panel.textContent="未找到服务，请核对型号或 PN。";openServicePopup(input,panel);return}
 const covered=groups.some(g=>g.active&&g.x.kind==="PrimeCare"&&g.rank===1);
 const hint=document.createElement("p");
 hint.className="hint";hint.textContent=covered?"已有对应 PrimeCare，请先核对覆盖范围，避免重复购买 AMS。":groups.every(g=>g.rank===4)?"当前未匹配到适用主机。请先核对房间配置，再选择其他服务。":"按服务合并显示。选择年限后添加，配件请先核对主机。";
 panel.append(hint);
 groups.forEach((g,i)=>{
  const row=document.createElement("div");
  row.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:9px 6px;border-bottom:1px solid #dce8e2";
  row.innerHTML='<div style="flex:1 1 230px;overflow-wrap:anywhere"><strong>'+escapeHtml(g.title)+'</strong><div class="hint">'+escapeHtml(g.note)+'</div></div>';
  if(!g.active){
   const select=document.createElement("select");
   select.style.width="auto";select.setAttribute("aria-label",g.title+" 年限及料号");
   g.options.forEach(o=>select.add(new Option(o.term+" 年 · PN "+o.pn,o.pn,false,o===g.x)));
   const button=document.createElement("button");button.type="button";button.textContent="添加";
   button.addEventListener("click",()=>{
    const choice=g.options[select.selectedIndex];
    input.value=serviceLabel(choice);
    (edit?document.querySelector('[data-editor-add="Service"]'):$("addRowBtn")).click();
    showServiceGroups(edit);
   });
   row.append(select,button);
  }
  if(i>=2||g.rank===4)extra.push({row,title:g.title.replace("Mediumn","Medium")+" ｜ "+serviceCondition(g.x,true)+(g.active?" · 已添加":"")});else panel.append(row);
 });
 if(extra.length){
  const picker=document.createElement("select"),preview=document.createElement("div");
  picker.setAttribute("aria-label","选择其他服务");
  picker.add(new Option("选择其他服务（"+extra.length+"）",""));
  extra.forEach((entry,i)=>picker.add(new Option(entry.title,String(i))));
  picker.addEventListener("change",()=>{
   preview.replaceChildren();
   if(picker.value!=="")preview.append(extra[+picker.value].row);
   positionServicePopup(input,panel);
  });
  panel.append(picker,preview);
 }
 openServicePopup(input,panel);
}
for(const id of ["serviceSearch","editorServiceSku"]){
 const input=$(id),panel=$(id==="serviceSearch"?"serviceGroups":"editorServiceGroups");
 input.setAttribute("aria-controls",panel.id);input.setAttribute("aria-expanded","false");
 panel.setAttribute("popover","manual");
 const move=()=>positionServicePopup(input,panel);
 window.addEventListener("resize",move);
 window.addEventListener("scroll",move,true);
 window.visualViewport?.addEventListener("resize",move);
 window.visualViewport?.addEventListener("scroll",move);
 const dismiss=e=>{if(!panel.hidden&&e.target!==input&&!panel.contains(e.target))closeServicePopup(panel)};
 document.addEventListener("pointerdown",dismiss,true);
 document.addEventListener("focusin",dismiss);
 panel.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();input.focus({preventScroll:true});closeServicePopup(panel)}});
 input.addEventListener("click",()=>{if(panel.hidden)showServiceGroups(id==="editorServiceSku")});
 input.addEventListener("input",()=>showServiceGroups(id==="editorServiceSku"));
 input.addEventListener("focus",()=>showServiceGroups(id==="editorServiceSku"));
 input.addEventListener("keydown",e=>{if(e.key==="Escape"){input.value="";showServiceGroups(id==="editorServiceSku")}});
}
$("addRowBtn").addEventListener("click",()=>{
 const query=$("serviceSearch").value.trim();
 if(!query){status("请输入产品型号、服务名称或 PN。",true);return;}
 const choices=serviceChoices(editorCatalog("Service"),query);
 if(choices.length>1){status("匹配到多项服务，请从列表选择具体型号和 PN。",true);return;}
 const exact=choices[0];
 if(!exact){status("未找到匹配的服务，请检查名称或 PN。",true);return;}
 if(matches.some(m=>serviceFamily(m.selected)===serviceFamily(exact))){status("该服务已在报价中，请在原行调整数量或年限。",true);return;}
 const baseName=exact.sku.replace(/-\d\s*YEAR$/i,"").replace(/-\dYear$/i,"");
 const candidates=priceRows.filter(x=>x.kind===exact.kind&&x.sku.replace(/-\d\s*YEAR$/i,"").replace(/-\dYear$/i,"")===baseName).sort((a,b)=>a.term-b.term);
 matches.push({product:{model:baseName,pn:exact.pn,qty:1},candidates:candidates.length?candidates:[exact],selected:exact,qty:1});
 $("serviceSearch").value="";
 refreshResult();
 status(`已添加：${exact.sku}`);
});
$("serviceSearch").addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();showServiceGroups();$("serviceGroups").querySelector("button,select")?.focus({preventScroll:true})}});

function translateFormula(formula,from,to){
 return formula.replace(/(\$?[A-Z]{1,3})(\$?)(\d+)/g,(all,col,absRow,row)=>absRow==="$"?all:col+absRow+(+row+(to-from)));
}
function formulaOf(cell){
 const v=cell.value;
 if(v&&typeof v==="object"&&v.formula)return "="+v.formula;
 if(typeof v==="string"&&v.startsWith("="))return v;
 return null;
}
function copyCellStyle(src,dst){
 if(src.style)dst.style=JSON.parse(JSON.stringify(src.style));
 if(src.numFmt)dst.numFmt=src.numFmt;
 if(src.alignment)dst.alignment=JSON.parse(JSON.stringify(src.alignment));
 if(src.border)dst.border=JSON.parse(JSON.stringify(src.border));
 if(src.fill)dst.fill=JSON.parse(JSON.stringify(src.fill));
 if(src.font)dst.font=JSON.parse(JSON.stringify(src.font));
 if(src.protection)dst.protection=JSON.parse(JSON.stringify(src.protection));
}
function findLastProductRow(ws,header){
 let last=header;
 for(let r=header+1;r<=ws.rowCount;r++){
  const a=cellVal(ws.getRow(r).getCell(1)),b=cellVal(ws.getRow(r).getCell(2));
  if(a!==null&&a!==undefined&&String(a).trim()!==""&&b!==null&&b!==undefined&&String(b).trim()!=="")last=r;
 }
 return last;
}
function xmlParse(text){
 const doc=new DOMParser().parseFromString(text,"application/xml");
 if(doc.getElementsByTagName("parsererror").length)throw new Error("Excel XML 解析失败，原始工作簿结构可能异常。");
 return doc;
}
function xtext(node){return new XMLSerializer().serializeToString(node)}
function childrenNS(node,name,ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"){
 return Array.from(node.getElementsByTagNameNS(ns,name));
}
function directChild(node,name,ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"){
 return Array.from(node.children||[]).find(x=>x.localName===name&&x.namespaceURI===ns)||null;
}
function colLetters(ref){return (ref.match(/^[A-Z]+/)||[""])[0]}
function translateFormulaText(formula,from,to){
 return formula.replace(/(\$?[A-Z]{1,3})(\$?)(\d+)/g,(all,col,abs,row)=>abs==="$"?all:col+abs+(Number(row)+(to-from)));
}
function makeCell(doc,ref,style,value,type){
 const ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main";
 const c=doc.createElementNS(ns,"c");c.setAttribute("r",ref);
 if(style)c.setAttribute("s",style);
 if(type==="inlineStr"){
  c.setAttribute("t","inlineStr");const is=doc.createElementNS(ns,"is"),t=doc.createElementNS(ns,"t");
  t.textContent=String(value??"");is.appendChild(t);c.appendChild(is);
 }else{
  const v=doc.createElementNS(ns,"v");v.textContent=String(value??0);c.appendChild(v);
 }
 return c;
}
function makeFormulaCell(doc,ref,style,formula){
 const ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main";
 const c=doc.createElementNS(ns,"c");c.setAttribute("r",ref);if(style)c.setAttribute("s",style);
 const f=doc.createElementNS(ns,"f");f.textContent=formula;c.appendChild(f);
 return c;
}
function getWorkbookSheetPath(workbookDoc,relsDoc,name){
 const relById={};
 for(const rel of Array.from(relsDoc.getElementsByTagNameNS("http://schemas.openxmlformats.org/package/2006/relationships","Relationship"))){
  relById[rel.getAttribute("Id")]=rel.getAttribute("Target");
 }
 const sheets=childrenNS(workbookDoc,"sheet");
 const found=sheets.find(x=>x.getAttribute("name").toLowerCase()===name.toLowerCase());if(!found)throw new Error(`原工作簿缺少 ${name} 工作表。`);
 const rid=found.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id");
 let target=relById[rid];if(!target)throw new Error(`${name} 工作表关系路径缺失。`);
 if(target.startsWith("/"))return target.slice(1);
 return "xl/"+target.replace(/^\.\//,"");
}
function detectPricelistSheetName(workbookDoc,devisDoc){
 const names=childrenNS(workbookDoc,"sheet").map(x=>x.getAttribute("name")).filter(Boolean);
 const nameSet=new Set(names);
 // First use the actual sheet reference inside Devis lookup formulas.
 const formulas=Array.from(devisDoc.getElementsByTagNameNS("http://schemas.openxmlformats.org/spreadsheetml/2006/main","f")).map(x=>x.textContent||"");
 for(const f of formulas){
  const m=f.match(/(?:'([^']+)'|([A-Za-z0-9 _.-]+))!/);
  if(m){const n=m[1]||m[2];if(nameSet.has(n)&&/^pricelist/i.test(n))return n;}
 }
 // Fallback: accept a uniquely named Pricelist worksheet, regardless of date suffix.
 const candidates=names.filter(n=>/^pricelist(?:\\s|$)/i.test(n));
 if(candidates.length===1)return candidates[0];
 if(candidates.length>1)throw new Error("检测到多个 Pricelist 工作表，无法确定 Devis 使用哪一个。请检查 Devis 的 VLOOKUP 公式引用。");
 throw new Error("原工作簿没有找到 Pricelist 工作表，也没有从 Devis 公式中识别到价格表引用。");
}
function columnNumberFromLetters(letters){
 let n=0;for(const ch of letters.toUpperCase())n=n*26+ch.charCodeAt(0)-64;return n;
}
function lettersFromColumnNumber(n){
 let out="";while(n){const r=(n-1)%26;out=String.fromCharCode(65+r)+out;n=Math.floor((n-1)/26);}return out;
}
function getLookupTargetColumn(formula,fallback){
 if(!formula)return fallback;
 const m=formula.match(/VLOOKUP\s*\([^,]+,\s*(?:'[^']+'|[^!]+)!\$?([A-Z]+)\$?\d*\s*:\s*\$?([A-Z]+)\$?\d*\s*,\s*(\d+)/i);
 if(!m)return fallback;
 const start=columnNumberFromLetters(m[1]),index=Number(m[3]);
 return lettersFromColumnNumber(start+index-1);
}
function addSortedRow(sheetData,row){
 const n=Number(row.getAttribute("r"));
 const existing=Array.from(sheetData.children).find(x=>x.localName==="row"&&Number(x.getAttribute("r"))>n);
 if(existing)sheetData.insertBefore(row,existing);else sheetData.appendChild(row);
}
function updateDimension(sheetDoc,lastRow,lastCol="AI"){
 const dim=childrenNS(sheetDoc,"dimension")[0];if(!dim)return;
 const old=dim.getAttribute("ref")||"A1:AI1",start=old.split(":")[0];
 dim.setAttribute("ref",`${start}:${lastCol}${Math.max(lastRow,Number((old.split(":")[1]||"1").match(/\d+/)?.[0]||1))}`);
}
function normalizeHeaderText(v){
 return String(v??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}
function compactHeaderText(v){return normalizeHeaderText(v).replace(/[^a-z0-9]/g,"");}
function getDevisHeaderColumns(){
 const ws=getSheet(devisWb,"Devis");if(!ws)throw new Error("客户文件中没有 Devis 工作表。");
 const row=ws.getRow(devisHeaderRow),map={};
 for(let c=1;c<=Math.max(ws.columnCount,ws.actualColumnCount,20);c++){
  const raw=cellVal(row.getCell(c));
  const text=normalizeHeaderText(raw);
  if(text)map[c]={text,compact:compactHeaderText(raw),raw:String(raw)};
 }
 const find=(predicate,label,required=false)=>{
  const hit=Object.entries(map).find(([c,t])=>predicate(t.text,t.compact));
  if(!hit&&required)throw new Error(`Devis 表头中找不到「${label}」列。已识别表头：${Object.entries(map).map(([c,t])=>`${colLetter(Number(c))}="${t.raw}"`).join(" | ")}`);
  return hit?Number(hit[0]):null;
 };
 return {
  model:find((t,c)=>c.includes("nomdumodele"),"Nom du modèle")||1,
  pn:find((t,c)=>c.includes("referenceproduit"),"Référence produit")||(Math.max(ws.columnCount,ws.actualColumnCount)>=2?2:null),
  qty:find((t,c)=>t.includes("quantite"),"Quantité"),
  fob:find((t,c)=>c.includes("fobstandard"),"FOB standard"),
  smrp:find((t,c)=>c==="smrp"||c.startsWith("smrp"),"SMRP"),
  msrp:find((t,c)=>c.includes("prixpublic"),"Prix Public"),
  support:find((t,c)=>c.includes("supportyealink"),"Support Yealink"),
  supportPct:find((t,c)=>c.includes("soutienyealink"),"% de soutien Yealink"),
  specialFob:find((t,c)=>c.includes("specialfob"),"Special FOB"),
  landed:find((t,c)=>c.includes("coutdebarque"),"Coût débarqué"),
  margin:find((t,c)=>c==="margin"||c.includes("margin"),"Margin"),
  discountPublic:find((t,c)=>c.includes("remiserevendeur")&&c.includes("prixpublic"),"Remise revendeur Base sur Prix Public"),
  discountSmrp:find((t,c)=>c.includes("remiserevendeur")&&c.includes("smrp"),"Remise revendeur Base sur SMRP"),
  resellerPrice:find((t,c)=>c.includes("prixrevendeur"),"Prix revendeur"),
  lastCol:Math.max(...Object.keys(map).map(Number),1)
 };
}
function colLetter(n){
 let out="";while(n){const r=(n-1)%26;out=String.fromCharCode(65+r)+out;n=Math.floor((n-1)/26);}return out;
}
function colLetterFromRef(ref){return (String(ref||"").match(/^[A-Z]+/)||[""])[0];}
function columnNumberFromLetters(letters){
 let n=0;for(const ch of String(letters||"").toUpperCase())n=n*26+ch.charCodeAt(0)-64;return n;
}
async function buildWorkbookByXml(){
 await loadLibrary("jszip");
 const cols=getDevisHeaderColumns();

 // Work on the exact uploaded workbook package so every original sheet, style, formula and hidden state is retained.
 const zip=await JSZip.loadAsync(devisFileBuffer);
 const workbookPath="xl/workbook.xml",relsPath="xl/_rels/workbook.xml.rels";
 const workbookDoc=xmlParse(await zip.file(workbookPath).async("string"));
 const relsDoc=xmlParse(await zip.file(relsPath).async("string"));
 const devisPath=getWorkbookSheetPath(workbookDoc,relsDoc,"Devis");
 const devisDoc=xmlParse(await zip.file(devisPath).async("string"));
 const ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main";
 const dData=childrenNS(devisDoc,"sheetData")[0];
 if(!dData)throw new Error("Devis 工作表缺少 sheetData。");
 const dRows=Array.from(dData.children).filter(x=>x.localName==="row");
 const rowNum=x=>Number(x.getAttribute("r"));
 const headerNum=devisHeaderRow;
 // Pick an existing populated row as the style template, preferring a visible hardware/service row.
 const sourceWs=getSheet(devisWb,"Devis");
 if(childrenNS(devisDoc,"f").some(f=>f.getAttribute("t")==="shared")){
  const masters=new Set(childrenNS(devisDoc,"f").filter(f=>f.getAttribute("t")==="shared"&&f.textContent).map(f=>f.getAttribute("si")));
  if(childrenNS(devisDoc,"f").some(f=>f.getAttribute("t")==="shared"&&!masters.has(f.getAttribute("si"))))throw new Error("原文件共享公式已损坏，请先通过「编辑已有 Devis」修复并重新上传。");
 }
 // Update existing product rows from the selected price list while preserving all other cells.
 if($("quoteMode").value!=="service"&&cols.model && (cols.landed||cols.margin)){
  for(const originalRow of dRows){
   const r=rowNum(originalRow);if(r<=headerNum)continue;
   const model=String(cellVal(sourceWs.getRow(r).getCell(cols.model))||"").trim();
   const pn=cols.pn?String(cellVal(sourceWs.getRow(r).getCell(cols.pn))||"").trim():"";
   const product=priceRows.find(x=>x.kind==="Product"&&(norm(productLabel(x))===norm(model)||!x.variant&&norm(x.sku)===norm(model))&&(!pn||String(x.pn).trim()===pn));
   if(!product)continue;
   if(cols.landed && Number(product.landedFactor)>0){
    const ref=colLetter(cols.landed)+r;
    const xmlCell=Array.from(originalRow.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref);
    const formula=xmlCell&&Array.from(xmlCell.children).find(x=>x.localName==="f");
    if(formula){
     const changed=formula.textContent.replace(/(\bI\$?\d+\s*\*\s*)(\d+(?:\.\d+)?)(\s*\/)/i,(all,head,old,tail)=>head+product.landedFactor+tail);
     if(changed!==formula.textContent){
      formula.textContent=changed;
      Array.from(xmlCell.children).filter(x=>x.localName==="v").forEach(x=>xmlCell.removeChild(x));
     }
    }
   }
   if(cols.margin && typeof product.smrpMargin==="number" && Number.isFinite(product.smrpMargin)){
    const ref=colLetter(cols.margin)+r;
    let xmlCell=Array.from(originalRow.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref);
    if(!xmlCell){xmlCell=devisDoc.createElementNS(ns,"c");xmlCell.setAttribute("r",ref);originalRow.appendChild(xmlCell);}
    xmlCell.removeAttribute("t");
    Array.from(xmlCell.children).filter(x=>["f","v","is"].includes(x.localName)).forEach(x=>xmlCell.removeChild(x));
    const formula=devisDoc.createElementNS(ns,"f");formula.textContent=product.smrpMargin+"+5%-$F$2";xmlCell.appendChild(formula);
    const cells=Array.from(originalRow.children).filter(x=>x.localName==="c");
    cells.sort((x,y)=>columnNumberFromLetters(colLetterFromRef(x.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(y.getAttribute("r"))));
    cells.forEach(x=>originalRow.appendChild(x));
   }
  }
 }
 let styleSourceNum=0,lastContentRow=headerNum;
 for(let r=headerNum+1;r<=sourceWs.rowCount;r++){
  const row=sourceWs.getRow(r);
  let hasContent=false;
  for(let c=1;c<=cols.lastCol;c++){
   const v=cellVal(row.getCell(c));
   if(v!==null&&v!==undefined&&v!==""){hasContent=true;break;}
  }
  if(hasContent)lastContentRow=r;
  if(!styleSourceNum&&cellVal(row.getCell(cols.model)))styleSourceNum=r;
 }
 if(!styleSourceNum)throw new Error("Devis 中没有可用于复制格式的产品行，请检查产品清单。");
 const template=dRows.find(x=>rowNum(x)===styleSourceNum);
 if(!template)throw new Error(`Devis 第 ${styleSourceNum} 行的格式模板不存在。`);
 const templateByCol={};
 Array.from(template.children).filter(x=>x.localName==="c").forEach(c=>templateByCol[colLetterFromRef(c.getAttribute("r"))]=c);
 const includeProducts=$("quoteMode").value!=="service",includeServices=$("quoteMode").value!=="product";
 const chosenProducts=includeProducts?selectedProducts:[];
 const sourceProduct=dRows.find(row=>rowNum(row)===headerNum+1)||template;
 const sourceProductNum=rowNum(sourceProduct);
 // Keep template lookup formulas: update only the selected models in the workbook's lookup sheet.
 if(chosenProducts.length){
  const priceSheetName=detectPricelistSheetName(workbookDoc,devisDoc);
  const priceSheet=getSheet(devisWb,priceSheetName);
  const pricePath=getWorkbookSheetPath(workbookDoc,relsDoc,priceSheetName);
  const priceDoc=xmlParse(await zip.file(pricePath).async("string"));
  const priceData=childrenNS(priceDoc,"sheetData")[0];
  if(!priceData||!priceSheet)throw new Error("原文件价格表无法读取。");
  const lookup={};
  for(const [key,column] of [["fob",cols.fob],["smrp",cols.smrp],["msrp",cols.msrp]]){
   if(!column)continue;
   const cell=Array.from(sourceProduct.children).find(x=>x.localName==="c"&&x.getAttribute("r")===colLetter(column)+sourceProductNum);
   const formula=Array.from(cell?.children||[]).find(x=>x.localName==="f");
   if(formula)lookup[key]=getLookupTargetColumn(formula.textContent||"",null);
  }
  const existingByModel=new Map();
  for(let n=1;n<=priceSheet.rowCount;n++){
   const name=String(cellVal(priceSheet.getRow(n).getCell(2))||"").trim().toLowerCase();
   if(name&&!existingByModel.has(name))existingByModel.set(name,n);
  }
  let nextRow=Math.max(priceSheet.rowCount,...Array.from(priceData.children).filter(x=>x.localName==="row").map(x=>Number(x.getAttribute("r"))||0))+1;
  for(const item of chosenProducts){
   const model=String(item.sku).trim(),key=model.toLowerCase();
   const found=existingByModel.get(key),r=found||nextRow++;
   if(!found)existingByModel.set(key,r);
   let row=Array.from(priceData.children).find(x=>x.localName==="row"&&Number(x.getAttribute("r"))===r);
   if(!row){row=priceDoc.createElementNS(ns,"row");row.setAttribute("r",String(r));addSortedRow(priceData,row);}
   const updates=new Map([["B",[model,"inlineStr"]],["C",[item.pn,"inlineStr"]]]);
   for(const key of ["fob","smrp","msrp"])if(lookup[key])updates.set(lookup[key],[Number(item[key])||0,"number"]);
   for(const [letter,[value,type]] of updates){
    const ref=letter+r,old=Array.from(row.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref);
    const style=old?.getAttribute("s")||"";
    if(old)row.removeChild(old);
    row.appendChild(makeCell(priceDoc,ref,style,value,type));
   }
   const cells=Array.from(row.children).filter(x=>x.localName==="c").sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r"))));
   cells.forEach(x=>row.appendChild(x));
  }
  updateDimension(priceDoc,nextRow-1,"G");
  zip.file(pricePath,xtext(priceDoc));
 }
 const productStart=Math.max(lastContentRow,...dRows.map(rowNum))+3;
 for(let i=0;i<chosenProducts.length;i++){
  const item=chosenProducts[i],r=productStart+i,row=sourceProduct.cloneNode(true);
  row.setAttribute("r",String(r));row.removeAttribute("hidden");
  for(const cell of Array.from(row.children).filter(x=>x.localName==="c")){
   const letter=colLetterFromRef(cell.getAttribute("r"));cell.setAttribute("r",letter+r);
   for(const formula of Array.from(cell.children).filter(x=>x.localName==="f")){
    formula.textContent=formula.textContent.replace(/([A-Z]{1,3})([0-9]+)/g,(all,col,num)=>Number(num)===sourceProductNum?col+r:all);
    Array.from(cell.children).filter(x=>x.localName==="v").forEach(x=>cell.removeChild(x));
   }
  }
  for(const [column,value,type] of [[cols.model,item.sku,"inlineStr"],[cols.pn,item.pn,"inlineStr"],[cols.qty,item.qty,"number"]]){
   if(!column)continue;
   const ref=colLetter(column)+r,old=Array.from(row.children).find(c=>c.localName==="c"&&c.getAttribute("r")===ref);
   const style=old?.getAttribute("s")||"";if(old)row.removeChild(old);
   row.appendChild(makeCell(devisDoc,ref,style,value,type));
  }
  const cells=Array.from(row.children).filter(c=>c.localName==="c");
  cells.sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r"))));
  cells.forEach(c=>row.appendChild(c));addSortedRow(dData,row);
 }
 // Leave exactly two empty row numbers between the last used row and the first appended service row.
 let targetStart=chosenProducts.length?productStart+chosenProducts.length+2:lastContentRow+3;
 const existingRowNumbers=new Set([...dRows.map(rowNum),...chosenProducts.map((_,i)=>productStart+i)]);
 const collides=()=>Array.from({length:includeServices?matches.length:0},(_,i)=>targetStart+i).some(n=>existingRowNumbers.has(n));
 if(collides())targetStart=Math.max(...Array.from(existingRowNumbers),lastContentRow)+3;
 const styleFor=column=>templateByCol[colLetter(column)]?.getAttribute("s")||"";
 const put=(row,column,value,type="number")=>row.appendChild(makeCell(devisDoc,`${colLetter(column)}${row.getAttribute("r")}`,styleFor(column),value,type));
 const putF=(row,column,formula)=>row.appendChild(makeFormulaCell(devisDoc,`${colLetter(column)}${row.getAttribute("r")}`,styleFor(column),formula));
 for(let i=0;i<(includeServices?matches.length:0);i++){
  const m=matches[i],r=targetStart+i;
  if(![m.selected.fob,m.selected.smrp,m.selected.msrp].every(v=>Number.isFinite(Number(v))&&Number(v)>0))throw new Error("服务价格缺失："+m.selected.sku);
  const row=template.cloneNode(false);row.setAttribute("r",String(r));row.removeAttribute("hidden");
  // Copy blank styled cells from the source row so the appended rows match the original Devis layout.
  for(let c=1;c<=cols.lastCol;c++){
   const letter=colLetter(c),srcCell=templateByCol[letter];
   if(srcCell){
    const style=srcCell.getAttribute("s");
    const blank=devisDoc.createElementNS(ns,"c");
    blank.setAttribute("r",`${letter}${r}`);
    if(style)blank.setAttribute("s",style);
    row.appendChild(blank);
   }
  }
  // Remove cloned cells in target columns before writing actual values/formulas.
  const replaceValue=(column,value,type="number")=>{
   if(!column)return;
   const ref=`${colLetter(column)}${r}`;
   const old=Array.from(row.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref);
   if(old)row.removeChild(old);
   put(row,column,value,type);
  };
  const replaceFormula=(column,formula)=>{
   if(!column)return;
   const ref=`${colLetter(column)}${r}`;
   const old=Array.from(row.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref);
   if(old)row.removeChild(old);
   putF(row,column,formula);
  };
  replaceValue(cols.model,m.selected.sku,"inlineStr");
  replaceValue(cols.pn,m.selected.pn,"inlineStr");
  replaceValue(cols.qty,m.qty);
  replaceValue(cols.fob,m.selected.fob);
  replaceValue(cols.smrp,m.selected.smrp);
  replaceValue(cols.msrp,m.selected.msrp);
  replaceValue(cols.support,0);
  if(cols.supportPct && cols.support && cols.fob)replaceFormula(cols.supportPct,`${colLetter(cols.support)}${r}/${colLetter(cols.fob)}${r}`);
  if(cols.specialFob){
   if(cols.fob)replaceFormula(cols.specialFob,cols.support?`${colLetter(cols.fob)}${r}-${colLetter(cols.support)}${r}`:`${colLetter(cols.fob)}${r}`);
   else replaceValue(cols.specialFob,m.selected.fob);
  }
  if(cols.landed){
   const divisor=Number(cellVal(sourceWs.getCell("J1")))>0?"$J$1":"1.14";
   if(cols.specialFob)replaceFormula(cols.landed,`${colLetter(cols.specialFob)}${r}/${divisor}`);
   else if(cols.fob)replaceFormula(cols.landed,`${colLetter(cols.fob)}${r}/${divisor}`);
   else replaceValue(cols.landed,m.selected.fob/1.14);
  }
  // Service reseller price is the SMRP; all derived columns reference the exported cells.
  if(cols.resellerPrice){
   if(cols.smrp)replaceFormula(cols.resellerPrice,`${colLetter(cols.smrp)}${r}`);
   else replaceValue(cols.resellerPrice,m.selected.smrp);
  }
  if(cols.margin){
   if(cols.resellerPrice&&cols.landed)replaceFormula(cols.margin,`(${colLetter(cols.resellerPrice)}${r}-${colLetter(cols.landed)}${r})/${colLetter(cols.resellerPrice)}${r}`);
   else replaceValue(cols.margin,(m.selected.smrp-m.selected.fob/1.14)/m.selected.smrp);
  }
  // Preserve original discount formulas and fill blank service margins from list price.

  if(cols.discountSmrp){
   if(cols.smrp&&cols.resellerPrice)replaceFormula(cols.discountSmrp,`(${colLetter(cols.smrp)}${r}-${colLetter(cols.resellerPrice)}${r})/${colLetter(cols.smrp)}${r}`);
   else replaceValue(cols.discountSmrp,0);
  }
  msXmlCost(devisDoc,dRows,headerNum,row,m,cols);
  // SpreadsheetML requires cells ordered by column.
  const cells=Array.from(row.children).filter(x=>x.localName==="c");
  cells.sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r"))));
  cells.forEach(c=>row.appendChild(c));
  addSortedRow(dData,row);
 }
 updateDimension(devisDoc,Math.max(lastContentRow,chosenProducts.length?productStart+chosenProducts.length-1:0,includeServices&&matches.length?targetStart+matches.length-1:0),colLetter(cols.lastCol));
 const calc=childrenNS(workbookDoc,"calcPr")[0]||workbookDoc.createElementNS(ns,"calcPr");
 calc.setAttribute("fullCalcOnLoad","1");calc.setAttribute("forceFullCalc","1");calc.setAttribute("calcMode","auto");
 if(!calc.parentNode)workbookDoc.documentElement.appendChild(calc);
 removeLegacyExtras(devisDoc,sourceWs,headerNum,cols);
 translateProductLabels(devisDoc,dRows,sourceWs,headerNum,cols.model);
 await editorResetChain(zip,workbookDoc,relsDoc);
 fillDevisDefaults(sourceWs,devisDoc);
 zip.file(devisPath,xtext(devisDoc));
 zip.file(workbookPath,xtext(workbookDoc));
 return await zip.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:6}});
}
function devisContactName(user,email){
 const meta=user?.user_metadata||{};
 const clean=v=>typeof v==="string"?v.trim().replace(/\s+/g," "):"";
 const parts=[meta.given_name||meta.first_name,meta.family_name||meta.last_name].map(clean).filter(Boolean).join(" ");
 for(const value of [meta.full_name,meta.name,meta.display_name,parts,user?.name]){
  const name=clean(value);
  if(name&&!name.includes("@"))return name;
 }
 const local=email.split("@")[0].split("+")[0];
 if(!/^[\p{L}’']+(?:[._-][\p{L}’']+)+$/u.test(local))return "";
 return local.split(/[._-]/).map(word=>word[0].toUpperCase()+word.slice(1)).join(" ");
}
// Use the same calendar day as the exported MS quotation filename.
function msDefaultFields(){
 let email="",user=null;
 try{
  const session=JSON.parse(localStorage.getItem("france-si-session")||"null");
  user=session?.user;
  email=String(session?.user?.email||session?.email||"").trim();
  if((!email||!user?.user_metadata)&&session?.access_token){
   const part=session.access_token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
   const claims=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(part),c=>c.charCodeAt(0))));
   if(!email)email=String(claims.email||"").trim();
   if(!user?.user_metadata)user=claims;
  }
 }catch{}
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Shanghai",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const day=Object.fromEntries(parts.map(p=>[p.type,p.value]));
 return {msContact:devisContactName(user,email),msEmail:email,msDate:day.year+"-"+day.month+"-"+day.day,msValidity:"1 mois"};
}
function prefillMsFields(){
 for(const [id,value] of Object.entries(msDefaultFields())){
  const node=$(id);
  if(node&&!node.disabled&&!node.value.trim())node.value=value;
 }
}
function fillDevisDefaults(ws,doc=null,editing=false){
 const defaults=msDefaultFields();
 const input=id=>String($("ms"+id)?.value||"").trim();
 const date=new Date((input("Date")||defaults.msDate)+"T00:00:00Z");
 const fields={noprojet:input("Project"),nprojet:input("Project"),contact:input("Contact")||defaults.msContact,
 emaildecontact:input("Email")||defaults.msEmail,distributer:input("Distributor"),distributeur:input("Distributor"),distributor:input("Distributor"),
 revendeur:input("Reseller"),ndesupport:input("Support"),date,validite:input("Validity")||defaults.msValidity};
 const rows=doc?childrenNS(doc,"row"):[];
 const targets=[];
 for(let n=1;n<=Math.min(9,ws.rowCount);n++){
  const key=compactHeaderText(cellVal(ws.getCell("A"+n)));
  if(Object.hasOwn(fields,key)&&(fields[key]||editing&&headerDrafts.edit.initial?.["ms"+msHeaderKeys[key]]))targets.push([n,2,key,fields[key]]);
  if((input("Promotion")||headerDrafts[headerMode].promotionEdited)&&compactHeaderText(cellVal(ws.getCell("D"+n)))==="politiquepromotionnelleexceptionnelle")
   targets.push([n,6,"promotion",input("Promotion")]);
 }
 for(const [n,col,key,value] of targets){
  const cell=ws.getCell(colLetter(col)+n),old=cell.value;
  if(cell.isMerged&&cell.master.address!==cell.address)continue;
  const editPromotion=key==="promotion"&&headerDrafts[headerMode].promotionEdited&&!cell.formula;
  const id="ms"+msHeaderKeys[key];
  const edited=editing&&headerMode==="edit"&&headerDrafts.edit.loaded&&msHeaderKeys[key]&&!cell.formula&&$(id).value!==(headerDrafts.edit.initial[id]??"");
  if(!edited&&!editPromotion&&old!=null&&(typeof old!=="string"||old.trim()!==""))continue;
  if(key==="promotion"){
   if(doc){
    for(const rule of childrenNS(doc,"dataValidation"))if(rule.getAttribute("sqref")==="F"+n)rule.setAttribute("showErrorMessage","0");
   }else if(cell.dataValidation)cell.dataValidation.showErrorMessage=false;
  }

  if(!doc){
   cell.value=value;
   if(key==="date")cell.numFmt='yyyy"/"m"/"d';
   continue;
  }
  const row=rows.find(r=>Number(r.getAttribute("r"))===n);if(!row)continue;
  const previous=childrenNS(row,"c").find(c=>c.getAttribute("r")===colLetter(col)+n);
  if(previous&&directChild(previous,"f"))continue;
  if(edited){
   for(const link of childrenNS(doc,"hyperlink"))if(link.getAttribute("ref")===cell.address)link.remove();
   for(const list of childrenNS(doc,"hyperlinks"))if(!childrenNS(list,"hyperlink").length)list.remove();
  }
  if(key==="date"&&/[yd]/i.test(cell.numFmt||"")){
   const epoch=ws.workbook.properties.date1904?Date.UTC(1904,0,1):Date.UTC(1899,11,30);
   editorSetXmlCell(doc,row,col,(date.getTime()-epoch)/86400000);
  }else{
   editorSetXmlCell(doc,row,col,key==="date"?date.getUTCFullYear()+"/"+(date.getUTCMonth()+1)+"/"+date.getUTCDate():value,"inlineStr");
  }
  childrenNS(row,"c").sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r")))).forEach(c=>row.appendChild(c));
 }
}

async function buildNewQuoteWorkbook(){
 await loadLibrary("exceljs");
 if(!selectedProducts.length)throw new Error("请先添加产品。");
 const response=await fetch("./devis-blank-template.base64?v=20261215-qa");
 if(!response.ok)throw new Error("默认 Devis 模板加载失败，请刷新页面重试。");
 const encoded=(await response.text()).trim();
 const binary=atob(encoded),bytes=new Uint8Array(binary.length);
 for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
 const book=new ExcelJS.Workbook();
 await book.xlsx.load(bytes);
 const sheet=getSheet(book,"Devis");
 if(!sheet||book.worksheets.length!==1)throw new Error("默认模板必须只包含 Devis 工作表。");
 const {client,project,extra}=quoteRates();
 if(client+project+extra>=1)throw new Error("总折扣需小于 100%。");
 const exchange=newMsRate();
 if($("msExchange")?.validity?.valid===false)throw new Error("请填写大于零的汇率。");
 sheet.getCell("J1").value=exchange;
 fillDevisDefaults(sheet);
 sheet.getCell("F1").value=$("clientLevel").value;
 sheet.getCell("F2").value={formula:formulaOf(sheet.getCell("F2")).replace(/^=/,""),result:client};
 sheet.getCell("F3").value=$("roomCount").value===""?null:Math.max(0,Math.floor(Number($("roomCount").value)||0));
 sheet.getCell("F4").value={formula:formulaOf(sheet.getCell("F4")).replace(/^=/,""),result:project};
 sheet.getCell("F6").value=$("extraDiscount").value===""?null:extra;
 for(const [ref,rule] of Object.entries(sheet.dataValidations.model))if(rule.formulae?.includes("#REF!"))delete sheet.dataValidations.model[ref];
 const template=sheet.getRow(12);
 const formulaByColumn={};
 for(let c=7;c<=14;c++)formulaByColumn[c]=formulaOf(template.getCell(c));
 const rows=selectedProducts.concat($("quoteMode").value==="both"?matches.map(m=>({...m.selected,qty:m.qty,serviceMargin:checkedMargin(m),service:true})):[]);
 for(let i=0;i<rows.length;i++){
  const item=rows[i],r=12+i,row=sheet.getRow(r),fob=Number(item.fob),smrp=Number(item.smrp),msrp=Number(item.msrp);
  row.hidden=false;
  if(!Number.isFinite(fob)||fob<=0||!Number.isFinite(smrp)||smrp<=0||!Number.isFinite(msrp)||msrp<=0)
   throw new Error(`价格表中「${item.sku}」的 FOB、SMRP 或 Prix Public 缺失，请检查当前价格表。`);
  if(r!==12){
   row.height=template.height;
   for(let c=1;c<=14;c++)copyCellStyle(template.getCell(c),row.getCell(c));
  }
  row.getCell(1).value=item.service?item.sku:exportModelLabel(productLabel(item));row.getCell(2).value=item.pn;
  row.getCell(3).value=Math.max(1,Math.floor(Number(item.qty)||1));
  row.getCell(4).value=fob;row.getCell(5).value=smrp;row.getCell(6).value=msrp;
  const put=(col,formula,result)=>row.getCell(col).value={formula:formula.replace(/^=/,""),result:Number.isFinite(result)?result:0};
  if(item.service){
   row.getCell(7).value=0;
   put(8,`G${r}/D${r}`,0);
   put(9,`D${r}-G${r}`,fob);
   const amount=fob/exchange,margin=item.serviceMargin,sale=margin==null?smrp:amount/(1-margin);
   put(10,`I${r}/$J$1`,amount);
   if(margin==null){
    put(14,`E${r}`,smrp);
    put(11,`(N${r}-J${r})/N${r}`,(smrp-amount)/smrp);
   }else{
    row.getCell(11).value=margin;
    put(14,`J${r}/(1-K${r})`,sale);
   }
   put(12,`(F${r}-E${r})/F${r}`,(msrp-smrp)/msrp);
   put(13,`(E${r}-N${r})/E${r}`,(smrp-sale)/smrp);
  }else{
   const original=col=>formulaByColumn[col]?translateFormula(formulaByColumn[col],12,r):null;
   put(7,`($F$4+$F$6)*E${r}*$J$1`,(project+extra)*smrp*exchange);
   put(8,original(8)||`G${r}/D${r}`,fob?(project+extra)*smrp*exchange/fob:0);
   put(9,original(9)||`D${r}-G${r}`,fob-(project+extra)*smrp*exchange);
   const landedFactor=Number(item.landedFactor)>0?Number(item.landedFactor):1.02;
   put(10,`I${r}*${landedFactor}/$J$1`,(fob-(project+extra)*smrp*exchange)*landedFactor/exchange);
   if(typeof item.smrpMargin!=="number"||!Number.isFinite(item.smrpMargin))throw new Error(`价格表中「${item.sku}」缺少 SMRP margin。`);
   put(11,`${item.smrpMargin}+5%-$F$2`,item.smrpMargin+0.05-client);
   put(13,original(13)||`$F$2+$F$4+$F$6`,client+project+extra);
   put(14,original(14)||`E${r}*(1-M${r})`,smrp*(1-client-project-extra));
   put(12,original(12)||`(F${r}-N${r})/F${r}`,(msrp-smrp*(1-client-project-extra))/msrp);
  }
 }
 book.calcProperties.fullCalcOnLoad=true;
 const buffer=await book.xlsx.writeBuffer();
 return new Blob([buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
$("exportBtn").addEventListener("click",async()=>{
 try{
  if(!selectedProducts.length&&(!matches.length||$("quoteMode").value==="product")||$("quoteMode").value==="service"&&!matches.length)throw new Error("请先添加所选报价内容。");
  if($("quoteMode").value==="service"&&(!devisWb||!devisFileBuffer)){
   const file=$("devisFile").files[0];
   if(!file)throw new Error("请先上传客户 Devis Excel。");
   await loadLibrary("exceljs");
   const buffer=await file.arrayBuffer(),workbook=new ExcelJS.Workbook();
   await workbook.xlsx.load(buffer);if(file!==$("devisFile").files[0]||$("quoteMode").value!=="service")throw new Error("文件或报价模式已切换，请重新匹配。");
   const sheet=getSheet(workbook,"Devis");if(!sheet)throw new Error("上传文件中找不到 Devis 工作表。");
   const header=findDevisHeader(sheet);
   devisWb=workbook;devisFileBuffer=buffer;devisHeaderRow=header;currentDevisName=file.name;importHeader("service",sheet);
  }
  $("exportBtn").disabled=true;status($("quoteMode").value==="service"?"正在原 Devis 后添加服务报价…":"正在生成报价 Excel…");
  const isGrace=msDefaultFields().msEmail.toLowerCase()==="grace.wan@yealink.com";
  const reseller=isGrace?$("msReseller").value.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g,"_"):"";
  const blob=$("quoteMode").value==="service"?await buildWorkbookByXml():await buildNewQuoteWorkbook();
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  const dateParts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Shanghai",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const datePart=type=>dateParts.find(part=>part.type===type).value;
  const date=`${datePart("year")}${datePart("month")}${datePart("day")}`;
  a.href=url;a.download=isGrace?`(MS)${reseller}- EU- ${date}.xlsx`:`${date}.xlsx`;a.click();URL.revokeObjectURL(url);
  void usageEvent("export_quote");
  status(`已生成 ${$("quoteMode").value==="service"?0:selectedProducts.length} 条产品、${$("quoteMode").value==="product"?0:matches.length} 条服务报价，公式已保留。`);
 }catch(e){status(e.message||String(e),true)}
 finally{renderProducts()}
});

/* Existing Devis editor: changes only product/service rows in the uploaded workbook package. */
let editorWb=null,editorBuffer=null,editorFileName="",editorHeader=0,editorCols=null,editorItems=[],editorTemplates={Product:0,Service:0},editorNextId=1;
function editorMessage(message,error=false){const node=$("editorStatus");node.textContent=message||"";node.classList.toggle("error",!!error)}
function setEditorMode(active){
 editorActive=active;
 showHeader(active?"edit":$("quoteMode").value==="service"?"service":"new");
 $("editorPanel").classList.toggle("hide",!active);
 $("editorToggleBtn").setAttribute("aria-pressed",String(active));$("editorToggleBtn").setAttribute("aria-expanded",String(active));
 document.querySelectorAll("[data-quote-mode]").forEach(button=>button.setAttribute("aria-pressed",String(!active&&button.dataset.quoteMode===$("quoteMode").value)));
 for(const id of ["devisUploadArea","productSection","serviceTypeField","defaultTermField","termHint","primecareByodHint","scanBtn","resetBtn","status","resultPanel"]){const node=$(id);if(node)node.hidden=active;}
 if(active)$("optionsSubtitle").textContent="上传原始 Devis，分别核对产品和服务并调整数量。";
 else $("optionsSubtitle").textContent="先选择报价类型，再添加产品或上传客户 Devis";
}
function editorReadColumns(wb,header){
 const prevWb=devisWb,prevHeader=devisHeaderRow;
 try{devisWb=wb;devisHeaderRow=header;return getDevisHeaderColumns();}
 finally{devisWb=prevWb;devisHeaderRow=prevHeader;}
}
function editorCatalog(type){return priceRows.filter(x=>type==="Product"?x.kind==="Product":x.kind==="AMS"||x.kind==="PrimeCare")}
function editorRender(){
 showServiceGroups(true);
 const active=editorItems.filter(x=>!x.deleted);
 for(const [type,id,label] of [["Product","editorProductRows","产品"],["Service","editorServiceRows","服务"]]){
  const query=$("editor"+type+"Search").value.trim().toLowerCase();
  const items=active.filter(x=>x.type===type&&(!query||(x.model+" "+(x.pn||"")).toLowerCase().includes(query)));
  $(id).innerHTML=items.map(item=>'<tr><td>'+escapeHtml(item.model)+'</td><td>'+escapeHtml(item.pn||"")+'</td><td><input class="editor-row-qty" data-editor-qty="'+item.id+'" aria-label="'+label+' '+escapeHtml(item.model)+' 数量" type="number" min="1" step="1" value="'+item.qty+'"></td>'+(type==="Service"?editorMarginCells(item):"")+'<td><button type="button" class="editor-delete" data-editor-delete="'+item.id+'">删除</button></td></tr>').join("")||'<tr><td colspan="'+(type==="Service"?7:4)+'">'+(query?'没有匹配的'+label:'暂无'+label+'行。')+'</td></tr>';
 }
 const p=active.filter(x=>x.type==="Product").length,s=active.length-p;
 $("editorSummary").innerHTML='<span>文件：<strong>'+escapeHtml(editorFileName)+'</strong></span><span>产品：<strong>'+p+'</strong></span><span>服务：<strong>'+s+'</strong></span><span>合计：<strong>'+active.length+'</strong></span>';
}
for(const type of ["Product","Service"])$("editor"+type+"Search").addEventListener("input",editorRender);
function editorRefreshSkuOptions(){
 for(const [type,id] of [["Product","editorProductOptions"]])
  $(id).innerHTML=editorCatalog(type).map(x=>'<option value="'+escapeHtml(type==="Product"?productLabel(x):serviceLabel(x))+'"></option>').join("");
}
$("editorToggleBtn").addEventListener("click",()=>setEditorMode(true));
$("editorFile").addEventListener("change",async()=>{
 const file=$("editorFile").files[0];
 editorWb=null;editorBuffer=null;editorItems=[];importHeader("edit",null);$("editorWorkspace").hidden=true;if(!file)return;
 try{
  if(!/\.xlsx$|\.xlsm$/i.test(file.name))throw new Error("仅支持 .xlsx 或 .xlsm 文件。");
  editorMessage("正在读取并识别产品、服务…");
  await loadLibrary("exceljs");
  const buffer=await file.arrayBuffer(),wb=new ExcelJS.Workbook();await wb.xlsx.load(buffer);
  if(file!==$("editorFile").files[0])return;
  const ws=getSheet(wb,"Devis");if(!ws)throw new Error("客户文件中没有名为 Devis 的工作表。");
  const header=findDevisHeader(ws),cols=editorReadColumns(wb,header);
  const items=[],templates={Product:0,Service:0};
  for(let r=header+1;r<=ws.rowCount;r++){
   const row=ws.getRow(r),model=cellVal(row.getCell(cols.model)),pn=cols.pn?cellVal(row.getCell(cols.pn)):"";
   if(model===null||model===undefined||String(model).trim()==="")continue;
   const service=isServiceSku(model),type=service?"Service":"Product";
   if(!templates[type])templates[type]=r;
   items.push({id:editorNextId++,sourceRow:r,type,...(service?readServiceCost(ws,row,cols,header):{}),model:String(model).trim(),pn:String(pn??"").trim(),qty:Math.max(1,Math.floor(cols.qty?num(mergedValue(ws,r,cols.qty))||1:1)),originalQty:Math.max(1,Math.floor(cols.qty?num(mergedValue(ws,r,cols.qty))||1:1)),deleted:false});
  }
  editorWb=wb;editorBuffer=buffer;editorFileName=file.name;editorHeader=header;editorCols=cols;editorItems=items;editorTemplates=templates;importHeader("edit",ws);
  $("editorWorkspace").hidden=false;editorRefreshSkuOptions();editorRender();
  editorMessage("识别完成。可以删除现有行或从当前价格表增加新产品、服务。");
 }catch(error){editorWb=null;editorBuffer=null;$("editorWorkspace").hidden=true;editorMessage(error.message||String(error),true)}
});
$("editorWorkspace").addEventListener("click",event=>{
 const remove=event.target.closest("[data-editor-delete]");
 if(remove){
  const item=editorItems.find(x=>x.id===Number(remove.dataset.editorDelete));
  if(item)item.deleted=true;
  editorRender();editorMessage("已标记删除；导出前仍可继续调整。");return;
 }
 const add=event.target.closest("[data-editor-add]");if(!add)return;
 try{
  if(!editorWb||!editorBuffer)throw new Error("请先上传客户原始 Devis。");
  const type=add.dataset.editorAdd,sku=$("editor"+type+"Sku").value.trim(),qty=Number($("editor"+type+"Qty").value);
  if(!sku)throw new Error("请输入"+(type==="Product"?"产品型号":"服务 SKU 或 PN")+"。");
  if(!Number.isSafeInteger(qty)||qty<1)throw new Error("数量必须为大于 0 的整数。");
  const catalog=editorCatalog(type),needle=sku.toLowerCase();
  const exact=catalog.filter(x=>(type==="Product"?productLabel(x):serviceLabel(x)).toLowerCase()===needle);
  const options=exact.length?exact:catalog.filter(x=>x.sku.toLowerCase()===needle||String(x.pn||"").toLowerCase()===needle);
  const candidates=type==="Service"?serviceChoices(catalog,sku):options.length?options:catalog.filter(x=>x.sku.toLowerCase().includes(needle)||String(x.pn||"").toLowerCase().includes(needle));
  if(candidates.length>1)throw new Error("匹配到多个型号或认证版本，请选择完整型号。");
  const found=candidates[0];
  if(!found)throw new Error("当前价格表中没有找到该 SKU，请核对名称或先更新价格表。");
  editorItems.push({id:editorNextId++,sourceRow:null,type,model:type==="Product"?productLabel(found):found.sku,pn:found.pn||"",qty,deleted:false,catalog:found});
  $("editor"+type+"Sku").value="";$("editor"+type+"Qty").value="1";editorRender();editorMessage("已添加："+(type==="Product"?productLabel(found):found.sku));
 }catch(error){editorMessage(error.message||String(error),true)}
});
$("editorWorkspace").addEventListener("change",event=>{
 const input=event.target.closest("[data-editor-qty]");if(!input)return;
 const item=editorItems.find(x=>x.id===Number(input.dataset.editorQty)),qty=Number(input.value);
 if(!item)return;
 if(!Number.isSafeInteger(qty)||qty<1){input.value=String(item.qty);editorMessage("数量必须为大于 0 的整数。",true);return}
 item.qty=qty;editorRender();editorMessage("已更新 "+item.model+" 的数量，导出时生效。");
});
for(const type of ["Product","Service"])$("editor"+type+"Sku").addEventListener("keydown",event=>{
 if(event.key==="Enter"){event.preventDefault();if(type==="Service"){showServiceGroups(true);$("editorServiceGroups").querySelector("button,select")?.focus({preventScroll:true});return}$("editorWorkspace").querySelector('[data-editor-add="'+type+'"]').click()}
});
function editorSetXmlCell(doc,row,column,value,type="number"){
 if(!column)return;
 const ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main",ref=colLetter(column)+row.getAttribute("r");
 const old=Array.from(row.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref),style=old?.getAttribute("s")||"";
 if(old)row.removeChild(old);
 row.appendChild(makeCell(doc,ref,style,value,type));
}
function editorSetXmlFormula(doc,row,column,formula){
 if(!column)return;
 const ref=colLetter(column)+row.getAttribute("r"),old=Array.from(row.children).find(x=>x.localName==="c"&&x.getAttribute("r")===ref),style=old?.getAttribute("s")||"";
 if(old)row.removeChild(old);
 row.appendChild(makeFormulaCell(doc,ref,style,formula));
}

function editorRecoverPrices(doc,rows,items){
 const c=editorCols;
 if([c.fob,c.smrp,c.msrp,c.support,c.supportPct,c.specialFob,c.landed,c.margin,c.discountPublic,c.discountSmrp,c.resellerPrice].some((v,i)=>v!==i+4))return;
 const cells=new Map(childrenNS(doc,"c").map(el=>[el.getAttribute("r"),el]));
 function value(ref){
  const raw=directChild(cells.get(ref)||{},"v")?.textContent||"0";
  return raw.endsWith("%")?parseFloat(raw)/100:Number(raw);
 }
 const rate=value("J1"),base=value("F2"),extra=value("F4")+value("F6");
 if(!Number.isFinite(rate)||Math.abs(rate-1.14)>1e-9)return;
 const groups=new Set(childrenNS(doc,"f").filter(f=>f.getAttribute("t")==="shared"&&f.textContent).map(f=>f.getAttribute("si")));
 let verified=false;
 for(const {sourceRow:r,type} of items){
  const service=type==="Service",d=value("D"+r),e=value("E"+r),p=value("F"+r);
  const g=service?0:extra*e*rate,i=d-g,j=i*(service?1:1.02)/rate,m=service?0:base+extra,n=e*(1-m);
  const rules={H:[g/d,'G'+r+'/D'+r],I:[i,'D'+r+'-G'+r],J:[j,'I'+r+(service?'/1.14':'*1.02/$J$1')],M:[m,service?'(E'+r+'-N'+r+')/E'+r:'$F$2+$F$4+$F$6'],N:[n,service?'E'+r:'E'+r+'*(1-M'+r+')']};
  if(service)rules.K=[(n-j)/n,'(N'+r+'-J'+r+')/N'+r];
  else{
   rules.G=[g,'($F$4+$F$6)*E'+r+'*$J$1'];
   rules.L=[(p-n)/p,'(F'+r+'-N'+r+')/F'+r];
  }
  const keys=Object.keys(rules);
  if(!keys.every(k=>{
   const f=directChild(cells.get(k+r)||{},"f");
   return f?.getAttribute("t")==="shared"&&!groups.has(f.getAttribute("si"))&&Math.abs(value(k+r)-rules[k][0])<1e-7;
  }))continue;
  for(const k of keys){
   const f=directChild(cells.get(k+r),"f");
   f.removeAttribute("t");f.removeAttribute("si");f.removeAttribute("ref");f.textContent=rules[k][1];
  }
  if(!service)verified=true;
 }
 // Older exports cloned an already cleared row. Only repair this exact pattern.
 if(verified)for(const {sourceRow:r,type} of items){
  if(type!=="Product"||directChild(cells.get("J"+r)||{},"f")?.textContent!=="I"+r+"*1.02/$J$1")continue;
  const formulas={G:'($F$4+$F$6)*E'+r+'*$J$1',H:'G'+r+'/D'+r,I:'D'+r+'-G'+r,L:'(F'+r+'-N'+r+')/F'+r,M:'$F$2+$F$4+$F$6',N:'E'+r+'*(1-M'+r+')'};
  if(!Object.keys(formulas).every(k=>cells.get(k+r)?.children.length===0))continue;
  for(const [k,body] of Object.entries(formulas)){
   const cell=cells.get(k+r),f=doc.createElementNS(cell.namespaceURI,"f");f.textContent=body;cell.appendChild(f);
  }
 }
}
function editorExpandShared(doc){
 const formulas=childrenNS(doc,"f").filter(f=>f.getAttribute("t")==="shared");
 const masters=new Map();
 for(const f of formulas)if(f.textContent)masters.set(f.getAttribute("si"),{ref:f.parentNode.getAttribute("r"),body:f.textContent});
 for(const f of formulas){
  const master=masters.get(f.getAttribute("si")),cell=f.parentNode;
  if(!master){
   if(!directChild(cell,"v")?.textContent)throw new Error(cell.getAttribute("r")+" 缺少共享公式和计算结果，请上传未损坏的原始报价。");
   throw new Error(cell.getAttribute("r")+" 的共享公式缺失，无法保留原公式，请使用未损坏的原报价。");
  }
  f.textContent=editorTranslate(master.body,master.ref,cell.getAttribute("r"));
  for(const attr of ["t","ref","si"])f.removeAttribute(attr);
 }
}
function editorTranslate(body,from,to){
 const col=ref=>columnNumberFromLetters(colLetterFromRef(ref)),num=ref=>Number(ref.match(/\d+$/)[0]);
 const dx=col(to)-col(from),dy=num(to)-num(from);
 return body.replace(/"(?:[^"]|"")*"|'(?:[^']|'')*'|\[[^\]]*\]|(?<![\w.])(\$?)([A-Z]{1,3})(\$?)(\d+)(?![\w.!(])/g,
  (all,ax,x,ay,y)=>x?(ax?ax+x:colLetter(col(x)+dx))+(ay?ay+y:Number(y)+dy):all);
}
function editorPack(doc,data,items){
 const detail=new Set(items.map(x=>x.sourceRow).filter(Boolean));
 let next=editorHeader+1,last=editorHeader;
 for(const row of Array.from(data.children)){
  const n=Number(row.getAttribute("r"));
  if(n<=editorHeader)continue;
  if(!detail.has(n)){
   if(!["v","f","is"].some(tag=>childrenNS(row,tag).some(el=>el.textContent))){row.remove();continue}
   next=n+1;last=n;continue;
  }
  last=next++;
  if(n===last)continue;
  row.setAttribute("r",last);
  for(const cell of childrenNS(row,"c")){
   const ref=cell.getAttribute("r"),target=colLetterFromRef(ref)+last;
   const f=directChild(cell,"f");
   if(f)f.textContent=editorTranslate(f.textContent,ref,target);
   cell.setAttribute("r",target);
  }
 }
 const dim=childrenNS(doc,"dimension")[0];
 if(dim)dim.setAttribute("ref",dim.getAttribute("ref").replace(/\d+$/,String(last)));
}
async function editorResetChain(zip,wb,rels){
 if(zip.file("xl/calcChain.xml")){
  zip.remove("xl/calcChain.xml");
  const path="[Content_Types].xml",types=xmlParse(await zip.file(path).async("string"));
  for(const node of Array.from(types.documentElement.children))if(node.getAttribute("PartName")==="/xl/calcChain.xml")node.remove();
  for(const node of Array.from(rels.documentElement.children))if(node.getAttribute("Type")?.endsWith("/calcChain"))node.remove();
  zip.file(path,xtext(types));zip.file("xl/_rels/workbook.xml.rels",xtext(rels));
 }
 const calc=childrenNS(wb,"calcPr")[0];
 if(calc){calc.setAttribute("fullCalcOnLoad","1");zip.file("xl/workbook.xml",xtext(wb))}
}
function editedPricing(){
 const d=headerDrafts.edit;
 if(headerMode!=="edit"||!d.loaded)return {};
 const changes={};
 for(const id of ["clientLevel","roomCount","extraDiscount","msExchange"]){
  const v=$(id).value.trim();
  if(v!==(d.initial[id]??""))changes[id]=v;
 }
 return changes;
}
function editorPricingPreview(){
 const d=headerDrafts.edit,changed=editedPricing(),q=quoteRates();
 if(!d.loaded)return;
 $("msClientDiscount").value="clientLevel" in changed?String(+(q.client*100).toFixed(6)):d.initial.msClientDiscount;
 $("msProjectDiscount").value="roomCount" in changed?String(+(q.project*100).toFixed(6)):d.initial.msProjectDiscount;
}
function writeEditedPricing(doc,book){
 const changed=editedPricing(),d=headerDrafts.edit;
 if(!Object.keys(changed).length)return;
 editorPricingPreview();
 for(const id of Object.keys(changed)){
  const v=changed[id];
  if($(id).validity?.badInput)throw new Error("请检查房间数、折扣和汇率。");
  if(id==="roomCount"&&(!Number.isSafeInteger(+v)||+v<0))throw new Error("房间数须为非负整数。");
  if(id==="msExchange"&&!(Number.isFinite(+v)&&+v>0))throw new Error("汇率必须大于零。");
  if(id==="extraDiscount"&&!(+v>=0&&+v<100))throw new Error("额外折扣应在 0% 到 100% 之间。");
 }
 if(["msClientDiscount","msProjectDiscount","extraDiscount"].reduce((sum,id)=>sum+Number($(id).value),0)>=100)throw new Error("总折扣需小于 100%。");
 const rows=new Map(childrenNS(doc,"row").map(r=>[+r.getAttribute("r"),r]));
 function write(id,value,kind="number",calculated=false){
  const ref=d.refs[id],row=rows.get(+ref.match(/\d+$/)[0]);
  if(!row)throw new Error("原表缺少报价参数行："+ref);
  const col=columnNumberFromLetters(colLetters(ref)),cell=childrenNS(row,"c").find(c=>c.getAttribute("r")===ref);
  const formula=cell&&directChild(cell,"f");
  if(formula&&calculated){
   const cached=directChild(cell,"v")||doc.createElementNS(cell.namespaceURI,"v");
   const asText=cell.getAttribute("t")==="str"||formula.textContent.includes('%"');
   if(asText)cell.setAttribute("t","str");
   cached.textContent=asText?String(+(value*100).toFixed(6))+"%":String(value);
   cell.appendChild(cached);
   return;
  }
  if(formula)throw new Error("原表 "+ref+" 由公式计算，无法直接覆盖。");
  if(value===""){if(cell)cell.remove()}
  else editorSetXmlCell(doc,row,col,value,kind);
  childrenNS(row,"c").sort((a,b)=>columnNumberFromLetters(colLetters(a.getAttribute("r")))-columnNumberFromLetters(colLetters(b.getAttribute("r")))).forEach(c=>row.appendChild(c));
 }
 for(const [id,v] of Object.entries(changed))write(id,id==="extraDiscount"&&v!==""?Number(v)/100:v,id==="clientLevel"?"inlineStr":"number");
 if("clientLevel" in changed)write("msClientDiscount",Number($("msClientDiscount").value)/100,"number",true);
 if("roomCount" in changed)write("msProjectDiscount",Number($("msProjectDiscount").value)/100,"number",true);
 const rateRef=d.refs.msExchange.replace(/^([A-Z]+)(\d+)$/,(_,col,row)=>"$"+col+"$"+row);
 for(const [num,row] of rows){
  if(num<=editorHeader)continue;
  for(const cell of childrenNS(row,"c")){
   const f=directChild(cell,"f");if(!f)continue;
   if("msExchange" in changed&&colLetters(cell.getAttribute("r"))===colLetter(editorCols.landed)&&/^\$?[A-Z]+\$?\d+\s*\/\s*1\.140*$/i.test(f.textContent))
    f.textContent=f.textContent.replace(/1\.140*$/,()=>rateRef);
   directChild(cell,"v")?.remove();
  }
 }
 const calc=childrenNS(book,"calcPr")[0]||book.createElementNS("http://schemas.openxmlformats.org/spreadsheetml/2006/main","calcPr");
 calc.setAttribute("calcMode","auto");calc.setAttribute("forceFullCalc","1");
 if(!calc.parentNode)book.documentElement.appendChild(calc);
}

async function editorBuildWorkbook(){
 await loadLibrary("jszip");
 const zip=await JSZip.loadAsync(editorBuffer),workbookPath="xl/workbook.xml",relsPath="xl/_rels/workbook.xml.rels";
 const workbookDoc=xmlParse(await zip.file(workbookPath).async("string")),relsDoc=xmlParse(await zip.file(relsPath).async("string"));
 const sheetPath=getWorkbookSheetPath(workbookDoc,relsDoc,"Devis"),sheetDoc=xmlParse(await zip.file(sheetPath).async("string"));
 const data=childrenNS(sheetDoc,"sheetData")[0];if(!data)throw new Error("Devis 工作表缺少 sheetData。");
 const rows=Array.from(data.children).filter(x=>x.localName==="row"),rowByNum=new Map(rows.map(r=>[Number(r.getAttribute("r")),r]));
 const cols=editorCols,active=editorItems.filter(x=>!x.deleted),original=editorItems.filter(x=>x.sourceRow);
 if(!active.length)throw new Error("请至少保留一条明细。");

 editorRecoverPrices(sheetDoc,rowByNum,original);
 const sharedCells=childrenNS(sheetDoc,"f").filter(f=>f.getAttribute("t")==="shared").map(f=>f.parentNode);
 editorExpandShared(sheetDoc);
 const damaged=new Set(sharedCells.filter(cell=>!directChild(cell,"f")).map(cell=>cell.getAttribute("r")));
 for(const list of childrenNS(sheetDoc,"dataValidations")){
  for(const rule of childrenNS(list,"dataValidation"))if(directChild(rule,"formula1")?.textContent==="#REF!")rule.remove();
  const count=childrenNS(list,"dataValidation").length;
  if(count)list.setAttribute("count",count);else list.remove();
 }
 translateProductLabels(sheetDoc,rows,getSheet(editorWb,"Devis"),editorHeader,cols.model);
 for(const item of original.filter(x=>!x.deleted&&x.type==="Service"))msXmlCost(sheetDoc,rows,editorHeader,rowByNum.get(item.sourceRow),item,cols);
 const packed=original.filter(x=>!x.deleted);
 for(const item of original.filter(x=>x.deleted))rowByNum.get(item.sourceRow)?.remove();
 for(const item of original.filter(x=>!x.deleted&&x.qty!==x.originalQty)){
  if(!cols.qty)throw new Error("原 Devis 缺少数量列，无法修改数量。");
  const row=rowByNum.get(item.sourceRow);if(!row)throw new Error("找不到原始报价行："+item.model);
  editorSetXmlCell(sheetDoc,row,cols.qty,item.qty);
  const cells=Array.from(row.children).filter(x=>x.localName==="c");
  cells.sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r"))));
  cells.forEach(cell=>row.appendChild(cell));
 }
 let lastRow=Math.max(getSheet(editorWb,"Devis").rowCount,...rows.map(r=>Number(r.getAttribute("r"))||0));
 const additions=active.filter(x=>!x.sourceRow);
 for(const item of additions){
  const templateNum=editorTemplates[item.type]||editorTemplates.Product||editorTemplates.Service;
  const template=rowByNum.get(templateNum);
  if(!template)throw new Error("原 Devis 中没有可用于新增行的格式模板，无法安全添加："+item.model);
  if(item.type==="Product"&&childrenNS(template,"c").some(cell=>damaged.has(cell.getAttribute("r"))))throw new Error("产品模板公式损坏，无法可靠计算新增产品价格，请使用原始报价。");
  const sourceNum=Number(template.getAttribute("r")),targetNum=++lastRow,row=template.cloneNode(true);
  row.setAttribute("r",String(targetNum));row.removeAttribute("hidden");
  for(const cell of Array.from(row.children).filter(x=>x.localName==="c")){
   const ref=cell.getAttribute("r"),letter=colLetterFromRef(ref);
   cell.setAttribute("r",letter+targetNum);
   for(const formula of Array.from(cell.children).filter(x=>x.localName==="f")){
    formula.textContent=editorTranslate(formula.textContent||"",ref,letter+targetNum);
    for(const cached of Array.from(cell.children).filter(x=>x.localName==="v"))cell.removeChild(cached);
   }
  }
  const p=item.catalog||priceRows.find(x=>x.sku===item.model);
  if(!p||![p.fob,p.smrp,p.msrp].every(v=>Number.isFinite(Number(v))&&Number(v)>0))throw new Error("新增项目价格缺失："+item.model);
  if(item.type==="Product"&&cols.margin&&!Number.isFinite(p.smrpMargin))throw new Error("缺少 SMRP margin："+item.model);
  editorSetXmlCell(sheetDoc,row,cols.model,exportModelLabel(item.model),"inlineStr");
  editorSetXmlCell(sheetDoc,row,cols.pn,item.pn||p.pn||"","inlineStr");
  editorSetXmlCell(sheetDoc,row,cols.qty,item.qty);
  if(cols.fob)editorSetXmlCell(sheetDoc,row,cols.fob,Number(p.fob)||0);
  if(cols.smrp)editorSetXmlCell(sheetDoc,row,cols.smrp,Number(p.smrp)||0);
  if(cols.msrp)editorSetXmlCell(sheetDoc,row,cols.msrp,Number(p.msrp)||0);
  if(item.type==="Service"){
   if(cols.support)editorSetXmlCell(sheetDoc,row,cols.support,0);
   if(cols.supportPct&&cols.support&&cols.fob)editorSetXmlFormula(sheetDoc,row,cols.supportPct,colLetter(cols.support)+targetNum+"/"+colLetter(cols.fob)+targetNum);
   if(cols.specialFob&&cols.fob)editorSetXmlFormula(sheetDoc,row,cols.specialFob,colLetter(cols.fob)+targetNum+(cols.support?"-"+colLetter(cols.support)+targetNum:""));
   if(cols.landed&&cols.specialFob)editorSetXmlFormula(sheetDoc,row,cols.landed,colLetter(cols.specialFob)+targetNum+(Number(getSheet(editorWb,"Devis").getCell("J1").value)>0?"/$J$1":"/1.14"));
   if(cols.resellerPrice&&cols.smrp)editorSetXmlFormula(sheetDoc,row,cols.resellerPrice,colLetter(cols.smrp)+targetNum);
   if(cols.margin&&cols.resellerPrice&&cols.landed)editorSetXmlFormula(sheetDoc,row,cols.margin,"("+colLetter(cols.resellerPrice)+targetNum+"-"+colLetter(cols.landed)+targetNum+")/"+colLetter(cols.resellerPrice)+targetNum);
   msXmlCost(sheetDoc,rows,editorHeader,row,item,cols);
   if(cols.discountPublic&&cols.msrp&&cols.smrp){
    const list=colLetter(cols.msrp)+targetNum,smrp=colLetter(cols.smrp)+targetNum;
    editorSetXmlFormula(sheetDoc,row,cols.discountPublic,"IFERROR(("+list+"-"+smrp+")/"+list+",0)");
   }
   if(cols.discountSmrp&&cols.smrp&&cols.resellerPrice)editorSetXmlFormula(sheetDoc,row,cols.discountSmrp,"("+colLetter(cols.smrp)+targetNum+"-"+colLetter(cols.resellerPrice)+targetNum+")/"+colLetter(cols.smrp)+targetNum);
  }else{
    if(!editorTemplates.Product){
     if(![cols.fob,cols.smrp,cols.msrp,cols.support,cols.supportPct,cols.specialFob,cols.landed,cols.margin,cols.discountPublic,cols.discountSmrp,cols.resellerPrice].every((v,i)=>v===4+i))throw new Error("缺少产品行模板");
     const r=targetNum;
     for(const [c,f] of [[7,`($F$4+$F$6)*E${r}*$J$1`],[8,`G${r}/D${r}`],[9,`D${r}-G${r}`],[12,`(F${r}-N${r})/F${r}`],[13,"$F$2+$F$4+$F$6"],[14,`E${r}*(1-M${r})`]])editorSetXmlFormula(sheetDoc,row,c,f);
    }
    if(cols.landed){
    const factor=Number(p.landedFactor)>0?Number(p.landedFactor):1.02;
    const landedBase=cols.specialFob?colLetter(cols.specialFob):colLetter(cols.fob);
    if(landedBase)editorSetXmlFormula(sheetDoc,row,cols.landed,landedBase+targetNum+"*"+factor+"/$J$1");
   }
   if(cols.margin&&typeof p.smrpMargin==="number")editorSetXmlFormula(sheetDoc,row,cols.margin,String(p.smrpMargin)+"+5%-$F$2");
  }
  const cells=Array.from(row.children).filter(x=>x.localName==="c");
  cells.sort((a,b)=>columnNumberFromLetters(colLetterFromRef(a.getAttribute("r")))-columnNumberFromLetters(colLetterFromRef(b.getAttribute("r"))));
  cells.forEach(x=>row.appendChild(x));addSortedRow(data,row);packed.push({sourceRow:targetNum});
 }
 editorPack(sheetDoc,data,packed);
 removeLegacyExtras(sheetDoc,getSheet(editorWb,"Devis"),editorHeader,cols);
 writeEditedPricing(sheetDoc,workbookDoc);
 await editorResetChain(zip,workbookDoc,relsDoc);
 fillDevisDefaults(getSheet(editorWb,"Devis"),sheetDoc,true);
 zip.file(sheetPath,xtext(sheetDoc));
 return await zip.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:6}});
}
$("editorExportBtn").addEventListener("click",async()=>{
 try{
  if(!editorWb||!editorBuffer)throw new Error("请先上传客户原始 Devis。");
  $("editorExportBtn").disabled=true;editorMessage("正在保留原工作簿结构并导出…");
  const blob=await editorBuildWorkbook(),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=editorFileName;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  void usageEvent("export_edit");
  editorMessage("导出完成，文件名保持为："+editorFileName+"。");
 }catch(error){editorMessage(error.message||String(error),true)}
 finally{$("editorExportBtn").disabled=false}
});

$("productResetBtn").addEventListener("click",()=>{selectedProducts=[];matches=[];$("productSearch").value="";$("resultPanel").classList.add("hide");renderProducts();status("");});
$("resetBtn").addEventListener("click",()=>{importHeader("service",null);devisWb=null;priceWb=null;devisFileBuffer=null;products=[];devisDataRows=[];serviceTemplateRow=0;matches=[];selectedProducts=[];$("devisFile").value="";$("serviceSearch").value="";$("resultPanel").classList.add("hide");status("")});

function msPriceWorkbook(rows){
 const wb=new ExcelJS.Workbook();
 for(const [kind,name] of [["Product","Price"],["PrimeCare","PrimeCare"],["AMS","AMS"]]){
  const items=rows.filter(x=>x.kind===kind);
  if(!items.length)continue;
  const ws=wb.addWorksheet(name,{views:[{state:"frozen",ySplit:1,xSplit:1}]});
  const product=kind==="Product",prime=kind==="PrimeCare";
  const headers=[product?"Model":"Name of "+name,product?"Part Number":"PN",product?"FOB":"FOB(USD)","SMRP(EURO)","MSRP/List Price(EURO)",product?"SMRP Margin":"Reseller Margin",...(product?["Type"]:prime?["Serie","Model","Years"]:["Model","Years"])];
  ws.addRow(headers);
  for(const x of items){
   const type=x.variant==="certified"?"ProAV Certification":x.variant==="non-certified"?"ProAV Non-Certification":"Standard";
   const byod=/BYOD/i.test(x.sku);
   const serie=x.serie||(byod?"Single package with peripherals":x.model);
   const models=x.includedModels??(byod?x.model:legacyPrimeModels[x.model])??"";
   const row=ws.addRow([x.sku,String(x.pn??""),x.fob,x.smrp,x.msrp,product?x.smrpMargin:x.resellerMargin,...(product?[type]:prime?[serie,models,x.term]:[x.model,x.term])]);
   row.height=prime?Math.max(36,16*Math.ceil(String(models).length/48)):30;
   row.eachCell(cell=>{
    cell.alignment={vertical:"middle",wrapText:true};
    if(row.number%2===0)cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFEAF5F0"}};
   });
  }
  ws.columns.forEach((col,i)=>{
   col.width=[product?36:54,20,16,18,26,20,prime?38:34,prime?68:12,12][i];
   if(i>=2&&i<=4)col.numFmt='#,##0.00';
   if(i===5)col.numFmt="0.00%";
  });
  const head=ws.getRow(1);head.height=26;
  head.eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF126652"}};c.alignment={vertical:"middle"}});
  ws.autoFilter={from:{row:1,column:1},to:{row:ws.rowCount,column:headers.length}};
 }
 return wb;
}
$("downloadMsPrice")?.addEventListener("click",async event=>{
 const button=event.currentTarget,notice=$("templateDownloadStatus");
 button.disabled=true;notice.textContent="正在生成最新 MS 价格表…";
 try{
  const data=await ownerRequest();
  if(!data.filename||!data.rows?.length)throw new Error("暂无可下载的 MS 价格表。");
  await loadLibrary("exceljs");
  const wb=msPriceWorkbook(data.rows);
  const bytes=await wb.xlsx.writeBuffer();
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
  const a=document.createElement("a");
  a.href=url;a.download=data.filename.replace(/\.[^.]+$/,"")+"_报价数据.xlsx";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  notice.textContent="价格表下载已开始（"+wb.worksheets.map(ws=>ws.name+" "+(ws.rowCount-1)+" 项").join("、")+"）。";
 }catch(error){notice.textContent=error.message||String(error)}
 finally{button.disabled=false}
});

$("downloadDevisTemplate").addEventListener("click",async event=>{
 event.preventDefault();
 const link=event.currentTarget,notice=$("templateDownloadStatus");
 link.style.pointerEvents="none";notice.textContent="正在准备模板…";
 try{
  const response=await fetch("./devis-blank-template.base64?v=20261215-qa");
  if(!response.ok)throw new Error("模板加载失败，请稍后重试。");
  const binary=atob((await response.text()).trim()),bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
  const a=document.createElement("a");a.href=url;a.download="Devis_Template.xlsx";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);notice.textContent="模板下载已开始。";
 }catch(error){notice.textContent=error.message||String(error)}
 finally{link.style.pointerEvents=""}
});
