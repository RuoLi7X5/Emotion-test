# 一次性测试后端 API 契约

本文件定义前端与未来服务端之间的接口约定。当前仓库尚未部署后端，以下为实现目标，不代表接口已经可用。

## 数据模型建议
TestSession:
- id：服务端生成的随机实例 ID
- test_slug：测试标识，例如 love-personality
- status：started | in_progress | completed
- answers：已保存的答案
- report：完成后生成并持久化的报告
- created_at / updated_at / completed_at
- binding_token_hash：浏览器绑定凭证的哈希，不保存明文凭证

## API
### POST /api/v1/tests/{test_slug}/sessions
首次打开时初始化会话。服务端创建随机会话及浏览器绑定凭证，通过 Secure、HttpOnly、SameSite Cookie 下发。若当前浏览器已绑定该测试会话，则返回现有状态。

### GET /api/v1/sessions/current
根据绑定 Cookie 获取当前会话状态。completed 时返回已保存报告，不得创建新测试。

### PUT /api/v1/sessions/current/answers
保存答题进度。服务端验证会话状态和绑定凭证；completed 会话拒绝修改答案。

### POST /api/v1/sessions/current/complete
提交答案并生成报告。服务端必须在事务/原子操作中检查会话未完成、校验答案、保存报告并更新 completed 状态。重复提交返回已保存的同一份报告。

## 状态规则
- started / in_progress -> completed
- completed -> completed（不可逆）
- completed 状态禁止重新答题、覆盖答案或重置报告。

## 安全与隐私
- 所有状态检查必须在服务端完成。
- Cookie 使用 Secure、HttpOnly、SameSite，并设置合理过期策略。
- 绑定 token 使用密码学安全随机数；数据库只存哈希。
- 对初始化和提交接口做速率限制。
- 不在日志中记录完整绑定 token、答案或敏感报告内容。
- 不将设备指纹视为身份认证。
- 无登录/额外验证时，链接持有人可能使用或查看该链接对应的测试实例；严格绑定 Cookie 会牺牲换设备恢复能力。

## 前端集成约定
前端通过统一 session adapter 调用 API，不在各测试页面重复实现会话协议。API 未配置时只允许本地演示模式，并明确提示数据仅保存在当前浏览器。
