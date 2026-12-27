# 未达之书 / UNDELIVERED — 来源说明 / Source notes

整理 / Compiled 2026-12-27

面向上海苏州河建筑遗产的虚实协作档案核验与交互叙事系统：玩家结合实地线索与纸质路书，通过折页对位、时序调度与单笔路径绘制等交互机制核查城市数字档案的遗漏；支持基于只读快照回溯分支并生成“团队公共决议 + 个人独立信件”双层结局，同时限制大模型辅助记录仅可引用玩家已获取的证据条目。底层零外部依赖实现原生 WebGL2 纸墨三维渲染管线与二进制 GLB 解析器（承载沿河 8 座桥、4,580 栋建筑、4 座独立地标模型的同视角实拍至三维过渡及无硬件加速环境下的软件绘制回退，配 65 张实地影像与 11 张对照加工图版），通过 58 项 `node --test` 端到端与不变量自动化测试。

A physical-digital archive verification and asymmetric co-op system for Suzhou Creek architectural heritage: players pair on-site clues with printed roadbooks across folding-alignment, timeline-scheduling, and single-stroke route mechanisms, fork read-only snapshots into a two-layer team-consensus and personal-letter finale, and restrict LLM-assisted notes strictly to collected evidence. Built with a zero-dependency native WebGL2 paper-ink renderer and binary GLB parser (8 bridges, 4,580 buildings, 4 landmarks with same-viewpoint photo-to-3D transitions and software-rendered fallback, plus 65 field photos and 11 controlled comparison plates), passing 58 automated `node --test` cases.

## 本地依据 / Local source references

- `Undelivered/DESIGN.md`
  SHA-256: `5acf3d33f11c10723e2384659d2249df4a19498f0989d02d4d6f6c6a0e82426b`
- `Undelivered/docs/开发计划.md`
  SHA-256: `b2696121fffa4ad6b7cdb9849c94c316edcbf574165dd735214fe8ebf0ad50f7`
- `Undelivered/prototype/package.json`
  SHA-256: `bccc998fc615fd2b703d8e1ac7c83b0663e16d2376fec91a367578f37a757a4c`
- `Undelivered/prototype/atlas/corridor-stage.mjs`
  SHA-256: `2e3f1217472197aaa037f50992ffce169fb51afa89c098d5d91b97c40bb4554a`
- `Undelivered/prototype/atlas/llm-relay-adapter.mjs`
  SHA-256: `781140995cee286f6595dc839b68954881d360b79f59e7e89d279eb35d2428b8`
- `Undelivered/prototype/atlas/history.mjs`
  SHA-256: `0b4e1786af92a0969d523f46d86dc3ed48cbe63804c9fea5c79ac740896e40c8`
