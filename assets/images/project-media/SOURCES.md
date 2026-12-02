# Project media sources

Retrieved on 2026-11-11 from the portfolio owner's public projects. PNG experiment figures are preserved byte-for-byte. No experiments were rerun for this update.

| Local file | Original file | Git blob SHA |
|---|---|---|
| medmlp-bloodmnist-accuracy.png | [MedMLP/notebooks/bloodmnist_accuracy.png](https://github.com/WRicd/MedMLP/blob/main/notebooks/bloodmnist_accuracy.png) | 5d3ac76e734c4035527ae568d8b54ed61a039193 |
| medmlp-bloodmnist-loss.png | [MedMLP/notebooks/bloodmnist_loss.png](https://github.com/WRicd/MedMLP/blob/main/notebooks/bloodmnist_loss.png) | ed06af49ce518fe18096a47493309a998b6d3d45 |
| medmlp-tissuemnist-ablation-accuracy.png | [MedMLP/notebooks/accuracy_evaluation.png](https://github.com/WRicd/MedMLP/blob/main/notebooks/accuracy_evaluation.png) | 5f5e0fa3f02d170986200a09ae3cb7cb14103cd3 |
| medmlp-tissuemnist-ablation-loss.png | [MedMLP/notebooks/loss_comparison.png](https://github.com/WRicd/MedMLP/blob/main/notebooks/loss_comparison.png) | 93d8b5352b9b733c47c4a3366973b94c4809d730 |
| shieldrl-driving-crashes.png | [SafeRL-Shield/safe_rl_driving_simplified/results/driving_crashes.png](https://github.com/WRicd/SafeRL-Shield/blob/main/safe_rl_driving_simplified/results/driving_crashes.png) | bdbb178f7d5e9a5568cc3b6b372b027f1dd77ca2 |
| shieldrl-driving-reward.png | [SafeRL-Shield/safe_rl_driving_simplified/results/driving_reward.png](https://github.com/WRicd/SafeRL-Shield/blob/main/safe_rl_driving_simplified/results/driving_reward.png) | ff4c326506d0ab1253aad985c9adb9407c47347e |
| shieldrl-gridworld-unsafe.png | [SafeRL-Shield/safe_rl_gridworld/results/9x9_unsafe.png](https://github.com/WRicd/SafeRL-Shield/blob/main/safe_rl_gridworld/results/9x9_unsafe.png) | 9d45968d6f0c290d6f75a7967ce3c4fd4d8e3bd4 |
| shieldrl-watertank-unsafe.png | [SafeRL-Shield/safe_rl_watertank/results/watertank_unsafe.png](https://github.com/WRicd/SafeRL-Shield/blob/main/safe_rl_watertank/results/watertank_unsafe.png) | 70a70ac9cfc585b3894d7026d8443970f2b8e4b8 |

## Live project screenshots & gameplay media

- deedscape-overview.jpg: immersive view of [DeedScape](https://wric.dpdns.org/), captured 2026-11-11 at 1280 × 720.
- deedscape-top-view.jpg: top-down view of the same live project, captured 2026-11-11 at 1280 × 720.
- aftermath-title.webp, aftermath-anomaly.webp, aftermath-ghost.webp, aftermath-absorb.webp, aftermath-level.webp, and `assets/videos/aftermath-720p.mp4`: transcoded / extracted from the local gameplay trailer `Aftermath.mp4` (SHA-256 `2b35416d1fc28ed1d6a27f934774b1a59881b5e669d2e83aa3621a8ea9c3eb66`, 1896 × 1080 H.264/AAC, 3m28s).

## Interpretation

- MedMLP's BloodMNIST curves show a 20-epoch validation/training run. The 83.72% test accuracy stated in the portfolio comes from the separate 30-epoch experiment recorded in the repository README.
- The generic source filenames accuracy_evaluation.png and loss_comparison.png currently contain TissueMNIST optimizer ablation figures over 10 epochs; local filenames reflect their actual contents.
- ShieldRL is an engineering reproduction with approximate supervisors. The driving plots contain nonzero crashes; they do not establish a formal or universal zero-violation guarantee.
