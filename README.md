# Emotion-test

一个面向手机端的中文心理趣味测试项目。采用“独立测试页面 + 共享组件”的结构，逐步扩展多款测试。

## 当前状态
- [x] 项目基础结构
- [x] 第一款测试：恋爱人格测试（前端演示版）
- [x] 核心开发规范
- [x] 后端一次性测试接口设计文档
- [ ] 接入云端 API 与数据库
- [ ] 配置正式生产环境并验证一次性测试流程

## 目录
```
/
├── index.html
├── shared/
│   ├── styles/base.css
│   └── js/test-session.js
├── love-personality/
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── docs/
    ├── PROJECT_REQUIREMENTS.md
    └── API_CONTRACT.md
```

## 本地预览
直接用浏览器打开 `love-personality/index.html` 即可预览前端演示。

## 演示版与正式版的区别
当前前端演示版使用浏览器本地存储保存答题结果，便于先验证题目、流程和视觉体验。它**不具备**跨设备同步、服务端永久锁定或防止链接转发的能力。

正式售卖前必须接入服务端 API 和数据库：首次访问初始化测试实例，服务端保存答题进度，提交时原子地将状态置为 completed，之后访问返回同一份报告。不能把 localStorage 或设备指纹当作安全认证。

详见：
- [项目开发规范](docs/PROJECT_REQUIREMENTS.md)
- [后端 API 契约](docs/API_CONTRACT.md)
