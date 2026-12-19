export const pages = ['home','product','highlights','specifications','about','contact'] as const;
export type Page = typeof pages[number];
export type Lang = 'zh-cn' | 'en';
export const copy = {
 'zh-cn': {
  productName:'陆空无人机', contactReady:'如需产品咨询，请通过邮件联系我们。', brand:'陆空', descriptor:'无人机产品展示', nav:['首页','产品','亮点','参数','关于我们','联系我们'],
  eyebrow:'陆空 / 产品展示', title:'探索陆空无人机', intro:'面向客户与合作伙伴的产品展示空间。了解产品概览、设计特点与品牌信息。',
  overview:'产品概览', overviewText:'在这里浏览产品外观与公开展示信息。正式产品资料将在确认后更新。',
  highlightsText:'产品展示特点将在资料确认后持续完善。', cards:['外观展示','图文浏览','双语体验'],
  cardText:['通过多视角展示了解产品外观。','集中浏览产品图片与介绍。','支持中文与英文内容切换。'],
  media:'媒体展示', renderLabel:'陆空无人机 · CAD 外观展示', video:'宣传视频待提供', gallery:'产品画廊', views:['陆空无人机整体外观','陆空无人机机身与车轮细节','陆空无人机旋翼细节'],
  aboutText:'陆空致力于呈现简洁清晰的产品信息。公司介绍与品牌理念将在确认后补充。',
  contactText:'咨询邮箱待确认。正式联系方式发布后可通过邮件联系。', email:'邮箱待确认',
  specsText:'公开参数待确认，确认后将在此展示。', specLabels:['产品名称','公开参数'], pending:'待确认',
  explore:'了解产品', back:'返回首页', menu:'导航', language:'切换语言', footer:'陆空 · 产品展示', close:'关闭', prev:'上一张', next:'下一张'
 },
 en: {
  productName:'Lukong drone', contactReady:'For product inquiries, please contact us by email.', brand:'LUKONG', descriptor:'Drone showcase', nav:['Home','Product','Highlights','Specifications','About','Contact'],
  eyebrow:'LUKONG / PRODUCT SHOWCASE', title:'Explore Lukong drones', intro:'A product showcase for customers and partners. Explore the overview, design highlights and brand information.',
  overview:'Product overview', overviewText:'Browse the product appearance and public showcase information. Confirmed product materials will be added here.',
  highlightsText:'Showcase details will be updated as materials are confirmed.', cards:['Visual showcase','Media browsing','Bilingual experience'],
  cardText:['Explore the product through multiple views.','Browse product images and descriptions together.','Switch between Chinese and English.'],
  media:'Media showcase', renderLabel:'Lukong drone · CAD appearance render', video:'Promotional video forthcoming', gallery:'Product gallery', views:['Lukong drone overall appearance','Lukong drone body and wheel detail','Lukong drone rotor detail'],
  aboutText:'Lukong aims to present clear, accessible product information. Company and brand details will be added after confirmation.',
  contactText:'The inquiry email is awaiting confirmation. Email contact will be available once published.', email:'Email pending',
  specsText:'Public specifications will appear here after confirmation.', specLabels:['Product name','Public specifications'], pending:'Pending',
  explore:'Explore product', back:'Back to home', menu:'Navigation', language:'Switch language', footer:'Lukong · Product showcase', close:'Close', prev:'Previous image', next:'Next image'
 }
} as const;
export function path(lang: Lang, page: Page) { return '/' + lang + '/' + (page === 'home' ? '' : page + '/'); }
