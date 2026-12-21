import {icon} from './icons.js'
export const roles=t=>[
 [t('Precision manufacturers','精密制造企业'),t('Choose one time-sensitive route between a workshop and an inspection lab. Compare door-to-door time and staff involvement with your current process.','选择车间与检测室之间一条时效敏感的路线，比较现有流程与试点流程的门到门时间和人力投入。')],
 [t('Logistics integrators','物流集成商'),t('Map the handoff points, pod circulation and operator workflow. Plan how the robot could fit into an existing factory logistics system.','梳理交接点、货舱周转与人员操作流程，一起评估机器人如何接入既有厂内物流系统。')],
 [t('Industrial park operators','园区运营方'),t('Review a shared landing area, pedestrian routes and site operating requirements with the flight operator before arranging a controlled trial.','与飞行运营方一起评估共享降落区、行人路线和园区运行要求，再安排封闭环境试验。')]
]
const focus=t=>[t('End-to-end delivery time','门到门配送时间'),t('Pod security and exchange','货舱锁定与交接'),t('Operator involvement','人工介入时长'),t('Loaded mode switching','带载模式切换')]
export function business(t,role=0){
 return `<section class="page-cover business-cover"><div class="eyebrow">${t('Business partnerships','商业合作')}</div>
 <h1>${t('Start with one route.','从一条路线开始。')}</h1>
 <p>${t('We’re looking for pilot partners to test urgent sample deliveries across precision manufacturing campuses.','我们正在寻找试点合作伙伴，共同验证精密制造园区内的紧急送样流程。')}</p>
 <button class="pill" data-action="brief">${t('Create a pilot brief','生成合作意向书')}</button></section>
 <section class="body-pad partnerships"><div><div class="eyebrow">${t('Ways to work together','合作方向')}</div><h2>${t('Your role in a pilot.','你可以如何参与？')}</h2></div>
 <div class="roles">${roles(t).map(([r,h],i)=>`<div><button data-role="${i}" aria-expanded="${i===role}">${r}${icon('plus',20)}</button><p ${i===role?'':'hidden'}>${h}</p></div>`).join('')}</div></section>
 <section class="body-pad pilot" id="brief"><div><div class="eyebrow">${t('Pilot planning','规划试点')}</div>
 <h2>${t('Create a pilot brief.','生成合作意向书。')}</h2>
 <p>${t('Describe a route and choose one outcome to measure. Your brief includes a suggested trial plan to share with your project team.','描述一条配送路线，选择希望衡量的指标。生成的文件会附上建议试点步骤，方便与项目团队讨论。')}</p>
 <p class="local">${t('Your details stay in this browser. Downloading the brief does not send it to AeroTerra.','信息仅在本浏览器中处理。下载意向书不会向AeroTerra 团队提交信息。')}</p></div>
 <form id="pilot-form">
 <label>${t('Organization','机构名称')}<input name="org" autocomplete="organization" maxlength="90" required pattern=".*\\S.*" placeholder="${t('Company or team name','公司或团队名称')}"></label>
 <label>${t('Partner type','合作方类型')}<span class="select"><select name="role">${roles(t).map(([r],i)=>`<option value="${i}" ${i===role?'selected':''}>${r}</option>`).join('')}</select>${icon('down',17)}</span></label>
 <label>${t('Delivery route','配送路线')}<input name="route" maxlength="150" required pattern=".*\\S.*" placeholder="${t('e.g. Assembly hall to metrology lab','例如，装配车间至计量实验室')}"></label>
 <label>${t('Primary measure','核心指标')}<span class="select"><select name="measure">${focus(t).map((r,i)=>`<option value="${i}">${r}</option>`).join('')}</select>${icon('down',17)}</span></label>
 <label>${t('Site notes (optional)','现场情况（选填）')}<textarea name="notes" maxlength="900" rows="3" placeholder="${t('Sample type, daily trips, site restrictions…','样件类型、每日频次、场地限制等…')}"></textarea></label>
 <button class="pill">${icon('download',18)}${t('Download brief','下载意向书')}</button><p role="status"></p>
 </form></section>`
}
export function download(t,form,zh){
 const data=new FormData(form)
 const [role,scope]=roles(t)[+data.get('role')],target=focus(t)[+data.get('measure')]
 const org=data.get('org').trim(),route=data.get('route').trim(),notes=data.get('notes').trim()
 const label=t('Pilot partnership brief','试点合作意向书')
 const lines=[
  'AEROTERRA     /     '+t('SKYROVER','AeroTerra 团队'),label,'',
  t('Organization','机构名称')+' — '+org,t('Partner type','合作方类型')+' — '+role,
  t('Route','路线')+' — '+route,t('Primary measure','核心指标')+' — '+target,
  ...(notes?[t('Site notes','现场情况')+' — '+notes]:[]),'',
  t('PARTNER SCOPE','合作范围'),scope,'',t('PROPOSED TRIAL','建议试点步骤'),
  t('1. Record current delivery time, handoffs and operator involvement for the proposed route.','1. 记录现有配送路线的用时、交接次数与人工投入。'),
  t('2. Review the payload, operating permissions, flight path, shared landing area and final ground segment together.','2. 共同评估载荷、运行许可、飞行路径、共享降落区和最后一段地面路线。'),
  t('3. Run repeated controlled trials. Record exceptions and compare the selected measure with the current process.','3. 在受控环境中重复试验，记录异常，并将选定指标与现有流程对比。'),
  '',t('For discussion only. This brief has not been submitted.','仅供讨论。本意向书尚未提交。')]
 const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=zh?'AeroTerra-试点合作意向书.txt':'AeroTerra-Pilot-Brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 form.querySelector('[role=status]').textContent=t('Brief generated on this device. No information was sent.','已在当前设备生成意向书，未发送任何信息。')
}
