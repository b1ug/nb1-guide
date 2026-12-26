export const coreSource = '0ef505d63f43fe564a0011c7e4d1c81d84056d2d';
export const topics = [
  ['getting-started', 'Get started', '入门'],
  ['playback-policy', 'Quiet hours', '播放时段'],
  ['browser', 'Browser tools', '浏览器工具'],
  ['api-v1', 'API', 'API 参考'],
  ['device-flash-reset', 'Device Flash reset', '设备 Flash 重置'],
  ['trigger-routing', 'Triggers and devices', 'Trigger 与设备'],
  ['remote-access', 'Remote access', '跨机接入'],
  ['agents', 'Agents', 'Agent 接入'],
  ['agent-notifications', 'Agents', 'Agent 通知'],
  ['install', 'Install', '安装'],
  ['support', 'Support', '支持'],
  ['changelog', 'Changelog', '变更记录'],
  ['api-v1-terminology', 'Terminology', '术语'],
  ['architecture', 'Architecture', '架构'],
];
export function pageRoute(topic, language = 'en') {
  return (language === 'zh-CN' ? '/zh/' : '/') + (topic === 'index' ? '' : topic);
}
export function sourceName(topic, language) {
  return topic === 'index' ? `pages/${language === 'zh-CN' ? 'zh/' : ''}index.md`
    : `docs/${topic}${language === 'zh-CN' ? '.zh-CN' : ''}.md`;
}
