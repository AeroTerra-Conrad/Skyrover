import type { Lang } from './site';

export const additions = {
 'zh-cn': {
  features: [
   { title: '前轮转向，后轮驱动', text: '地面行驶采用前轮转向、后轮驱动的设计，旨在减少转弯时的轮胎滑移与能量损耗。实际转向效率需结合地面条件测试。' },
   { title: '货运箱快速拆卸', text: '货运箱采用可快速拆卸的设计，便于在接收点取走或更换货箱。交接耗时将在试点中验证。' },
   { title: '自锁保持形态', text: '带自锁功能的推杆电机用于飞行与陆地形态切换。切换完成后，设计上可依靠自锁保持位置，减少执行机构持续供电的需求。' },
   { title: '车轮兼顾防护', text: '车轮兼具地面行驶与螺旋桨周边防护的设计用途，旨在降低螺旋桨与周围物体直接接触的风险。防护效果仍需测试验证。' }
  ],
  galleryTitle: '实物与设计图',
  galleryNote: '实物照片展示当前原型，CAD 图片展示设计视图。两者用于说明研发过程。',
  images: ['飞行形态原型照片', '轮式形态原型照片', '整机 CAD 爆炸视图', '货运箱 CAD 设计图'],
  buildTitle: '制作过程',
  buildNote: '团队在工作台上开展原型制作与装配。以下为部分过程记录。',
  buildImages: ['团队在工作台制作原型', '原型部件与制作过程记录'],
  videoTitle: 'Skyrover CAD 爆炸视图视频',
  videoNote: '设计动画展示整机的分解视图。'
 },
 en: {
  features: [
   { title: 'Front steering, rear drive', text: 'The ground design uses front-wheel steering and rear-wheel drive to reduce tire slip and energy loss in turns. Actual steering efficiency requires testing on relevant surfaces.' },
   { title: 'Quick-release cargo box', text: 'The cargo box is designed for quick removal so it can be retrieved or exchanged at the receiving point. Handoff time remains to be validated in a pilot.' },
   { title: 'Self-locking position hold', text: 'Self-locking linear actuators support switching between flight and ground configurations. The design aims to hold position after switching with less need for continuous actuator power.' },
   { title: 'Wheels with a protective role', text: 'The wheels are designed for ground travel and to help shield the propeller area, reducing the risk of direct contact with surrounding objects. Protection requires testing.' }
  ],
  galleryTitle: 'Prototype and design views',
  galleryNote: 'Photographs show the current prototype. CAD images show design views and help illustrate the development process.',
  images: ['Flight-mode prototype photograph', 'Ground-mode prototype photograph', 'Exploded CAD view', 'Cargo box CAD design'],
  buildTitle: 'Making the prototype',
  buildNote: 'The team works on prototype fabrication and assembly at the bench. These images show selected moments from the process.',
  buildImages: ['Team working on the prototype', 'Prototype parts and build process'],
  videoTitle: 'Skyrover exploded CAD animation',
  videoNote: 'This design animation shows an exploded view of the complete system.'
 }
} as const satisfies Record<Lang, unknown>;

export const validationItems = {
 'zh-cn': ['任务完成情况', '样品保持情况', '载货形态切换成功情况', '货箱交接耗时', '人工参与时间', '样品全程送达时间', '每班配送次数', '单次配送成本'],
 en: ['Mission completion', 'Cargo retention', 'Loaded mode-switch success', 'Cargo box handoff time', 'Operator involvement', 'End-to-end delivery time', 'Deliveries per shift', 'Cost per delivery']
} as const;
export const validationTitle = { 'zh-cn': '试点验证关注项', en: 'Pilot evaluation areas' } as const;
export const validationNote = {
 'zh-cn': '以下为拟评估项目，具体测量方法与结果需结合现场试点确认。',
 en: 'These are proposed evaluation areas. Methods and results require site-specific pilot validation.'
} as const;
