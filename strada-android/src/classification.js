import {lineup,colours} from './motor.js'
import {raceGrid} from './race.js'
import {timeStr} from './route.js'
import {lengthLabel} from './hud.js'
import {tr} from './i18n.js'

// Keep finished times separate from the live distance to the leader.
// The field freezes the instant you cross. No invented times for cars behind.
export function raceTable(s,p){
  const grid=!s.competing
  const rows=grid?[...raceGrid,{name:'You',player:true,carId:s.carId}]:s.race.order
  const first=rows[0]
  const gap=r=>{
    if(grid)return ''
    if(r===first)return r.finishTime==null?tr('Leader'):timeStr(r.finishTime)
    if(r.finishTime!=null)return '+'+(r.finishTime-first.finishTime).toFixed(3)+' s'
    const d=first.d-r.d
    if(d<.05)return tr('Level')
    return tr(lengthLabel(d,p.imperial)+(first.finishTime==null?'':' left'))
  }
  return '<table class="lapChart places"><thead><tr><th>'+tr('Pos')+'</th><th>'+tr('Driver')+'</th><th>'+tr('Car')+'</th>'+
    (grid?'':'<th>'+tr(first.finishTime==null?'Gap':'Result')+'</th>')+'</tr></thead><tbody>'+
    rows.map((r,i)=>{
      const tint=r.player?p.paints[s.carId]:r.tint
      return '<tr'+(r.player?' class="playerRow"':'')+'><td>'+(i+1)+'</td><th scope="row">'+tr(r.name)+'</th>'+
        '<td><i style="--paint:'+colours[tint][1]+'"></i>'+tr(lineup[r.carId].name)+'</td>'+
        (grid?'':'<td>'+gap(r)+'</td>')+'</tr>'
    }).join('')+'</tbody></table>'
}
export function raceResult(s){
  const r=s.race
  const pos=['Victory','2nd place','3rd place','4th place','5th place','6th place'][r.place-1]
  return '<span class="raceResult">'+tr(pos)+'</span> &nbsp; '+timeStr(s.timing)
}
