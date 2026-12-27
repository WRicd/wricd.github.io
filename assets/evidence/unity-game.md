# Aftermath（残响） — 来源说明 / Source notes

整理 / Compiled 2026-12-27

基于 Unity 3D 与 C# 构建 4 个可游玩三维核心关卡与多物理耦合解谜机制：包含基于引用计数（`_activeSwitchCount`）的多开关反重力区域（`GravityZone`）与四元数平滑翻转（`PlayerGravityReceiver`）、非线性距离衰减磁吸/排斥力场（`MagneticWallCC`）、模拟质量传导、带 0.5 秒离板缓冲（`releaseDelay = 0.5f`）的防抖压板（`PressurePlate`）、量子幽灵追踪吸收状态机，以及含相机背面（`screenPos.z < 0`）镜像翻转修正的 3D-to-2D 屏幕边缘方向引导器（`ScreenEdgeGuide`）与 `ScriptableObject` 叙事内生天文档案图鉴。

Four playable Unity 3D levels in C# coupling reference-counted multi-switch anti-gravity zones (`_activeSwitchCount` in `GravityZone`) with `Quaternion.Slerp` orientation (`PlayerGravityReceiver`), distance-falloff magnetic walls (`MagneticWallCC`), `0.5 s` debounced pressure plates (`PressurePlate`), a Quantum Phantom pursuit/absorption FSM, deduplicated multi-node checkpoint persistence, behind-camera (`screenPos.z < 0`) mirror-corrected 3D-to-2D screen-edge wayfinding (`ScreenEdgeGuide`), and `ScriptableObject` diegetic astronomy archives.

## 本地依据 / Local source references

- `Rainbow-at-Times-Ebb/Assets/Scripts/GameManager/ScreenEdgeGuide.cs`
  SHA-256: `82584b6fdda9d8f4120d335cb382b57e775d6866552e3c7e4ac34e9e1a7b403e`
- `Rainbow-at-Times-Ebb/Assets/Scripts/Props/GravityControlZone.cs`
  SHA-256: `16bec1be48f9775087659ea8befb89c0524197e2a5f566912cf9d5f3ef6f4bfa`
- `Rainbow-at-Times-Ebb/Assets/Scripts/Player/PlayerGravityReceiver.cs`
  SHA-256: `cc988e11e0cd492e3568268e889d3b7a7432f0584202f144943d3382d469558d`
- `Rainbow-at-Times-Ebb/Assets/Scripts/Props/DevicePull.cs`
  SHA-256: `4542e0247b3f803a49c6c9184047243f65bf9ba3f7babcccf4ad4f881bb3f6e1`
- `Rainbow-at-Times-Ebb/Assets/Scripts/Props/PressurePlate.cs`
  SHA-256: `3559be90480186956e519c811547f64a3e31d8a785f2827ea7c71854dd3b69f3`
