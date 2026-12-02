import {CONFIG} from './config.js';
export function getCurrentDate(){if(CONFIG.testMode.enabled)return new Date(`${CONFIG.testMode.simulatedDate}T12:00:00`);const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
export function isDateAvailable(day){const d=getCurrentDate();if(d.getFullYear()>CONFIG.year)return true;if(d.getFullYear()<CONFIG.year)return false;if(d.getMonth()!==11)return d.getMonth()>11;return day<=d.getDate()}
export function formatDate(day){return new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'long'}).format(new Date(CONFIG.year,11,day))}
