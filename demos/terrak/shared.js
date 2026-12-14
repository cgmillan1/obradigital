/* TERRAK Motors demo data, shared by the admin and the public inventory page (same browser, localStorage). */
(function(){
const PX=id=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;
const CF=id=>`https://d2ol7oe51mr4n9.cloudfront.net/user_38ur1oBOIIh5eVpMoWiUDtGB2bt/${id}.jpg`;
const KEY='terrak_motors_demo_v1';
const TAX=.0845;
const NEWCAR={id:'n1',type:'car',title:'2021 Range Rover Sport HSE',year:2021,make:'Land Rover',model:'Range Rover Sport',trim:'HSE',vin:'SALWR2SU4MA781204',miles:38200,price:52900,cost:47700,recon:750,img:PX(16510645),days:0};
function seed(){return {v:1,
 inv:[
  {id:'c1',type:'car',title:'2017 Mazda CX-5 Grand Touring',miles:68400,price:17900,cost:14600,recon:600,days:12,img:PX(33145484),ch:['web','ig','fb','ksl']},
  {id:'c2',type:'car',title:'2020 Volvo S60 T5 Momentum',miles:41200,price:24500,cost:20800,recon:500,days:34,img:PX(35628774),ch:['web','ig','fb','mkt','ksl']},
  {id:'c3',type:'car',title:'2019 Kia Sorento EX V6',miles:52900,price:21300,cost:18100,recon:650,days:51,img:PX(9737282),ch:['web','fb','ksl']},
  {id:'c4',type:'car',title:'2018 BMW X5 xDrive35i',miles:61800,price:27900,cost:24200,recon:900,days:8,img:PX(12152877),ch:['web','ig','fb','mkt','ksl']},
  {id:'c5',type:'car',title:'1998 Toyota 4Runner SR5',miles:198000,price:8900,cost:6400,recon:700,days:96,img:PX(7980871),ch:['web','ksl']},
  {id:'m1',type:'moto',title:'TERRAK Sport 990',miles:0,price:13990,cost:11400,recon:0,days:22,img:CF('b61fc9fe-20ae-417b-bea4-a4d40dcc72df'),ch:['web','ig','fb']},
  {id:'m2',type:'moto',title:'TERRAK Street 890 R',miles:0,price:11490,cost:9300,recon:0,days:9,img:CF('2d794fea-9585-4a11-86cc-ee8a17bf0690'),ch:['web','ig','fb','ksl']},
  {id:'m3',type:'moto',title:'TERRAK Trail 790',miles:0,price:12690,cost:10300,recon:0,days:64,img:CF('2bd6c4dc-6bc9-45f9-a547-c0b7219d3ff7'),ch:['web','ig']},
  {id:'m4',type:'moto',title:'TERRAK Café 450',miles:0,price:8990,cost:7200,recon:0,days:17,img:CF('4d42163b-1189-43ec-bf6f-8483b14d9d4d'),ch:['web','ig','fb']},
  {id:'m5',type:'moto',title:'TERRAK Sport 690',miles:0,price:9990,cost:8100,recon:0,days:5,img:CF('42ebf379-502a-4388-849b-71e6157933e3'),ch:['web','ig','fb','ksl']}
 ],
 sold:[['2016 Honda CR-V EX',16900,2650,'car'],['TERRAK Trail 790',12690,2140,'moto'],['2019 Ford Escape SE',15400,2380,'car'],['TERRAK Street 890 R',11490,1990,'moto'],['2017 Jeep Cherokee Latitude',14800,2210,'car'],['2015 Toyota Camry SE',12900,2460,'car'],['TERRAK Café 450',8990,1520,'moto'],['2018 Subaru Outback',19900,3120,'car'],['TERRAK Sport 990',13990,2380,'moto']].map(([t,p,pr,ty],i)=>({title:t,price:p,profit:pr,type:ty,ago:i+1})),
 act:[{k:'post',t:'Posted 2017 Mazda CX-5 to Instagram, Facebook and KSL',w:'2h ago'},{k:'sold',t:'Sold TERRAK Sport 990 · profit $2,380',w:'Yesterday'},{k:'msg',t:'3 new messages about the 2020 Volvo S60',w:'Yesterday'},{k:'price',t:'Lowered the 1998 Toyota 4Runner by $500',w:'2 days ago'}]}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s}catch(e){}return seed()}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function reset(){try{localStorage.removeItem(KEY)}catch(e){}}
window.TM={KEY,TAX,NEWCAR,PX,load,save,reset,seed,money:v=>'$'+Math.round(v).toLocaleString('en-US'),miles:v=>v?Math.round(v).toLocaleString('en-US')+' mi':'New'};
})();
