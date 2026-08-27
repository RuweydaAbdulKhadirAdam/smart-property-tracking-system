export const normalizeImei=value=>value?.replace(/[ -]/g,'');
export const normalizeSerial=value=>value?.trim().replace(/\s+/g,' ').toUpperCase();
export const validImei=value=>/^\d{15}$/.test(value)&&[...value].reduce((sum,d,i)=>{let n=+d*(i%2?2:1);return sum+(n>9?n-9:n)},0)%10===0;
