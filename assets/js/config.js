window.CLOCKBEEP_CONFIG = {
  activeTZKey: "NY",
  timezones: {
    NY:   { label: "NY",   zone: "America/New_York" },
    LON:  { label: "LON",  zone: "Europe/London" },
    THR:  { label: "THR",  zone: "Asia/Tehran" },
    TYO:  { label: "TYO",  zone: "Asia/Tokyo" }
  },
  sessions: {
    NY:  [ {h0:20,m0:0,h1:0,m1:0,  key:"s1"}, {h0:3,m0:0,h1:6,m1:0, key:"s2"}, {h0:8,m0:0,h1:12,m1:0, key:"s3"} ],
    LON: [ {h0:7, m0:0,h1:10,m1:0, key:"s1"}, {h0:11,m0:0,h1:14,m1:0, key:"s2"}, {h0:15,m0:0,h1:18,m1:0, key:"s3"} ],
    THR: [ {h0:7, m0:0,h1:10,m1:0, key:"s1"}, {h0:11,m0:0,h1:14,m1:0, key:"s2"}, {h0:15,m0:0,h1:18,m1:0, key:"s3"} ],
    TYO: [ {h0:9, m0:0,h1:12,m1:0, key:"s1"}, {h0:13,m0:0,h1:16,m1:0, key:"s2"}, {h0:20,m0:0,h1:23,m1:0, key:"s3"} ]
  },
  killzones: {
    NY:  [ {h0:2,m0:0,h1:5,m1:0,   key:"k1"}, {h0:7, m0:0,h1:10,m1:0, key:"k2"}, {h0:12,m0:0,h1:15,m1:0, key:"k3"} ],
    LON: [ {h0:2,m0:0,h1:5,m1:0,   key:"k1"}, {h0:7, m0:0,h1:10,m1:0, key:"k2"}, {h0:12,m0:0,h1:15,m1:0, key:"k3"} ],
    THR: [ {h0:2,m0:0,h1:5,m1:0,   key:"k1"}, {h0:10,m0:0,h1:12,m1:0, key:"k2"}, {h0:14,m0:0,h1:16,m1:0, key:"k3"} ],
    TYO: [ {h0:8,m0:0,h1:9,m1:0,   key:"k1"}, {h0:12,m0:0,h1:13,m1:0, key:"k2"}, {h0:22,m0:0,h1:23,m1:0, key:"k3"} ]
  },
  paletteDefaults: {
    css: { bg:"#0b0f14", fg:"#e6edf3", tick:"#334155", ring:"#121823", neon:"#39ff14", hourNum:"#9fb1c7" },
    session: { s1:"#00ffaa", s2:"#60a5fa", s3:"#facc15" },
    kill:    { k1:"#ec4899", k2:"#ef4444", k3:"#3b82f6" },
    alpha: 0.18
  },
  ringOuter: 47.5,
  ringInner: 39.0,
  hourNumScalePct: 30,
  digitalFontPx: 12,
  hands: { hourLen:24, hourWide:1.7, minLen:39.9, minWide:0.7, secLen:43, secWide:0.4 },
  toggles: { showSeconds:false, showSessions:true, showKill:true, lightTheme:false }
};