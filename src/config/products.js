import Tmax from "./Tmax.js";
import TmaxXT from "./TmaxXT.js";
import CVS from "./CVS.js";
import Formula from "./Formula.js";
import TmaxDC from "./tmax-dc.js";
import FormulaM from "./formula-m.js";
import LC1D from "./LC1D.js";
import threeTS from "./three-ts.js";
import threeRT20 from "./three-rt20.js";
import threeRT6 from "./three-rt6.js";
import DZ15 from "./DZ15.js";
import DZ20 from "./DZ20.js";
import NM1 from "./NM1.js";
import NXB63G from "./NXB-63G.js";
import NXMS from "./NXMS.js";
import NXM from "./NXM.js";
import CDM1 from "./CDM1.js";
import CDM1L from "./CDM1L.js";
import CDM3S from "./cdm3s.js";
import CDM3LS from "./CDM3LS.js";
import CDM3E from "./cdm3e.js";
import s71200 from "./S7-1200.js";
import s71200G2 from "./S7-1200-G2.js";
import s71500 from "./S7-1500.js";
import plc1500 from "./plc-1500.js";
import s7200smart from "./S7-200-SMART.js";
import s7300 from "./S7-300.js";
import s7400 from "./S7-400.js";
import acs880 from "./ACS880.js";
import acs580 from "./ACS580.js";
import acs550 from "./ACS550.js";
import acs530 from "./ACS530.js";
import acs510 from "./ACS510.js";
import acs380 from "./ACS380.js";
import acs180 from "./ACS180.js";
import atv12 from "./ATV12.js";
import atv320 from "./ATV320.js";
import atv610 from "./ATV610.js";
import atv212 from "./ATV212.js";
import atv310a from "./ATV310A.js";
import atv310e from "./ATV310E.js";
import atv340 from "./ATV340.js";
import atv630 from "./ATV630.js";
import atv600 from "./ATV600.js";
import ATV900 from "./ATV900.js";
import ATV930 from "./ATV930.js";
import MGM from "./mgm.js";
import MHM from "./mhm.js";
import MINASA6 from "./minis-a6.js";
import NXB63 from "./nxb-63.js";
import NB1_63 from "./nb1-63.js";
import NB1_63DC from "./NB1-63DC.js";
import NB7 from "./NB7.js";
import NXB125 from "./nxb-125.js";
import nb1_63h from "./nb1-63h.js";
import S200 from "./S200.js";
import SH200 from "./sh200.js";
import S200MDC from "./s200mdc.js";
import S200MUC from "./s200muc.js";
import S800 from "./s800.js";
import JZ7 from "./jz7.js";
import JZC1 from "./JZC1.js";
import JZC4s from "./JZC4s.js";
import HMI from './HMI.js'
import NXC from './nxc.js'
import CM3L from './CM3L.js'
import DZ15LE from './DZ15LE.js'
import EZD from './EZD.js'
import GV2 from './GV2.js'
import threert25 from './three-RT25.js'
import threert5 from './three-rt5.js'
import CDM10 from './CDM10.js'
import NS from './NS.js'
import NSX from './NSX.js'
import A9PRO from './A9PRO.js'

const obj = {
  A9PRO,
  NS,
  NSX,
  CDM10,
  '3RT25': threert25,
  '3RT5': threert5,
  GV2,
  EZD,
  DZ15LE,
  CM3L,
  CDM1L,
  NXC,
  HMI,
  JZ7,
  JZC1,
  JZC4s,
  S200,
  SH200,
  S800,
  "S200M DC": S200MDC,
  "S200M UC": S200MUC,
  "NXB-63": NXB63,
  "NB1-63": NB1_63,
  "NB1-63DC": NB1_63DC,
  "NXB-125": NXB125,
  "NB1-63H": nb1_63h,
  NB7,
  MGM,
  MHM,
  "MINAS A6": MINASA6,
  ATV310A: atv310a,
  ATV630: atv630,
  ATV310E: atv310e,
  ATV900,
  ATV930,
  ATV600: atv600,
  ATV12: atv12,
  ATV320: atv320,
  ATV340: atv340,
  ATV610: atv610,
  ATV212: atv212,
  ACS180: acs180,
  ACS380: acs380,
  ACS510: acs510,
  ACS530: acs530,
  ACS880: acs880,
  ACS580: acs580,
  ACS550: acs550,
  Tmax,
  "Tmax XT": TmaxXT,
  TmaxXT,
  CVS,
  Formula,
  "Tmax DC": TmaxDC,
  TmaxDC,
  "Formula M": FormulaM,
  LC1D,
  "3TS": threeTS,
  "3RT20": threeRT20,
  "3RT6": threeRT6,
  DZ15,
  DZ20,
  NM1,
  "NXB-63G": NXB63G,
  NXMS,
  NXM,
  CDM1,
  CDM3S,
  CDM3LS,
  CDM3E,
  "S7-1200": s71200,
  "S7-1200 G2": s71200G2,
  "S7-1500": s71500,
  "PLC-1500": plc1500,
  "S7-200 SMART": s7200smart,
  "S7-300": s7300,
  "S7-400": s7400,
};

// Count total product entries
// console.log(
//   "items=",
//   Object.values(obj).reduce((rs, items) => rs + items.length, 0),
// );

// Compare old and new lists
// console.log(
//   "diff:",
//   diffAndMergeLists({
//     oldList: TmaxXT,
//     newList: TargetList,
//     idKey: "orderId",
//     compareFields: ["model", "price"],
//     overwriteFields: ["url", "remark"],
//     preserveFields: ["showPrice"],
//   }),
// );
export default obj;
