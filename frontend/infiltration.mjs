import {infiltrationModel} from './infiltration-model.mjs'
// Only soil-backed land gets a learned time profile. Infrastructure keeps
// its own design capacity. The hardware of drains and wells is unchanged.
export const soilKinds=new Set(['grass','field','tree','garden','rice','hill','forest','orchard','play'])
const {slope,first,plateau}=infiltrationModel
export function relativeRate(minutes){
 return 1+slope*(Math.min(plateau,Math.max(first,minutes))-first)
}
// Preserve the old nominal one-hour capacity under a continuous water supply.
// The solver evaluates capacity at the start of each quarter-minute.
let meanFactor=0
for(let i=0;i<240;i++)meanFactor+=relativeRate(i/4)/240
export const soilFactor=minutes=>relativeRate(minutes)/meanFactor
