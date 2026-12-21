import {header,footer,stage,homeMore,productMore,about,nav} from './pages.js'
import {business} from './business.js'

export const linkFor=(zh,page)=>'/' + (zh?'zh-cn':'en') + '/' + (page==='home'?'':page+'/')
export const pageTitle=(t,page)=>[
 'Skyrover — '+t('Air-Ground Delivery Robot','空地一体配送机器人'),
 t('About Us','关于我们'),t('Skyrover | Product','Skyrover 产品'),t('Business Partnerships','商业合作')
][nav.indexOf(page)]+' · AeroTerra'

export function markup(zh,route,sound=false,mode=0,role=0){
 const t=(en,cn)=>zh?cn:en
 const content=route==='about'?about(t):route==='business'?business(t,role)
   :stage(t,mode,route==='product')+(route==='product'?productMore(t):homeMore(t))
 return (header(t,route,zh,sound)+'<main tabindex="-1" id="main">'+content+'</main>'+footer(t))
  .replace(/href="#(home|about|product|business)"/g,(_,page)=>'href="'+linkFor(zh,page)+'" data-route="'+page+'"')
}
