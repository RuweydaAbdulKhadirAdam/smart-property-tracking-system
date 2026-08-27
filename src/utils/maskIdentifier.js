export default function maskIdentifier(value=''){return value.length>6?`${value.slice(0,3)}${'*'.repeat(Math.max(0,value.length-6))}${value.slice(-3)}`:value}
