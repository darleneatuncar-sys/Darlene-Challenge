const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxfznu4qf4pbx752ZyJTpQ4d27WRZjNXARLRPjyo5zqthMtTZ1-PaIcwSQb_SU_ry9W3A/exec';
export function createParticipation(name){return {id:globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,name,startedAt:new Date().toISOString()};}
export function finishParticipation(p,answers){const finishedAt=new Date().toISOString();return {...p,answers,finishedAt,durationMs:new Date(finishedAt)-new Date(p.startedAt)};}
// Apps Script no expone la respuesta CORS en el navegador: un resultado opaco no confirma el registro.
export async function sendParticipation(participation){await fetch(ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(participation)});}
