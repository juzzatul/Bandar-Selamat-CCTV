// Coordinates and visible labels transcribed from the rendered one-page PDF. Equipment assignment uncertainty is explicitly marked.
export const locations=[
{lid:'01',name:'Wisma PL',x:1020,y:674,e:[['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Static IP Bullet Camera','IP not specified']]},
{lid:'02',name:'Menara PL - Repeater',x:650,y:860,e:[['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Wireless AP','IP not specified']]},
{lid:'03',name:'Ibu Pejabat Polis Labuan',x:1520,y:665,e:[['Wireless AP','IP not specified'],['Control Room 2','IP not specified']]},
{lid:'04',name:'Ujana Kewangan Repeater',x:1060,y:340,e:[['Wireless AP','IP not specified'],['Wireless AP','IP not specified']]},
{lid:'05',name:'Mariner Awam PL1',x:1400,y:345,e:[['Wireless AP','IP not specified'],['Static IP Bullet Camera','IP not specified']]},
{lid:'06',name:'Mariner Awam PL2',x:1580,y:190,e:[['IP PTZ Camera','IP not specified']]},
{lid:'07',name:'Pejalanan Kaki',x:1310,y:900,e:[['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['IP PTZ Camera','IP not specified']]},
{lid:'08',name:'Bank Simpanan Nasional (BSN)',x:1640,y:900,e:[['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['Static IP Bullet Camera','IP not specified'],['Static IP Bullet Camera','IP not specified']]},
{lid:'09',name:'Kedai Kopi Hap Juan',x:1450,y:1060,e:[['Wireless AP','IP not specified'],['Analog PTZ Camera','IP not specified']]},
{lid:'10',name:'Taman Muhibbah',x:500,y:200,e:[['Analog PTZ Camera','IP not specified'],['Wireless AP','IP not specified']]},
{lid:'11',name:'Star Walk (near Maxis)',x:650,y:395,e:[['Static IP Bullet Camera','IP not specified'],['Static IP Bullet Camera','IP not specified'],['Wireless AP','IP not specified'],['Wireless AP','IP not specified']]},
{lid:'12',name:'UTC - Roundabout',x:955,y:1080,e:[['Wireless AP','IP not specified'],['Static IP Bullet Camera','IP not specified'],['Static IP Bullet Camera','IP not specified']]},
{lid:'13',name:'Kompleks Sukan Laut Antarabangsa',x:350,y:465,e:[['IP PTZ Camera','IP not specified'],['Wireless AP','IP not specified']]},
{lid:'14',name:'Milimewah Supermarket',x:255,y:710,e:[['Analog PTZ Camera','IP not specified'],['Wireless AP','IP not specified']]},
{lid:'15',name:'Hotel Pulau Labuan',x:560,y:1130,e:[['Wireless AP','IP not specified'],['Static IP Bullet Camera','IP not specified'],['Static IP Bullet Camera','IP not specified']]},
{lid:'16',name:'Labuan Supermarket',x:250,y:1000,e:[['Wireless AP','IP not specified'],['Wireless AP','IP not specified'],['IP PTZ Camera','IP not specified']]}
];
export const scenarios={
'Static IP Bullet Camera':['Camera offline','No video','Poor image quality','Intermittent connectivity','Incorrect IP configuration','Power or PoE issue','Network connectivity failure','Camera access failure','Recording issue'],
'IP PTZ Camera':['Camera offline','No video','Pan malfunction','Tilt malfunction','Zoom malfunction','PTZ control failure','Network communication failure','Power issue','Recording issue'],
'Analog PTZ Camera':['Camera power failure','No video signal','Poor video quality','PTZ movement failure','Pan or tilt malfunction','Zoom malfunction','Video transmission issue','Cable connection issue','Controller communication failure'],
'Wireless AP':['AP offline','No wireless signal','Weak wireless coverage','Client cannot connect','Incorrect IP configuration','Gateway connectivity failure','Power or PoE issue','Wireless configuration problem','Interference','Upstream connectivity failure'],
'Wireless Bridge Link':['Wireless link disconnected','Weak signal','Unstable connection','Alignment issue','Power failure','Configuration mismatch','Interference','Network connectivity failure'],
'UTP Hardwired Link':['Cable disconnected','Cable damaged','No link indication','Switch port malfunction','Incorrect connection','Network communication failure'],
'Repeater':['Repeater offline','Upstream connection failure','Downstream connectivity failure','Wireless bridge problem','Power issue','IP configuration problem','Intermittent connectivity']
};



