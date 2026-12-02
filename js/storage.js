const KEY='31-dias-de-nosotros-progress-v1';const empty={discovered:[],redeemedCoupons:[],birthdayGiftOpened:false,introSeen:false,quizAnswers:{}};
export function loadState(){try{return {...empty,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...empty}}}
export function saveState(s){localStorage.setItem(KEY,JSON.stringify(s))}
export function markDiscovered(s,d){if(!s.discovered.includes(d))s.discovered.push(d);saveState(s)}
export function toggleCoupon(s,d){s.redeemedCoupons=s.redeemedCoupons.includes(d)?s.redeemedCoupons.filter(x=>x!==d):[...s.redeemedCoupons,d];saveState(s)}
