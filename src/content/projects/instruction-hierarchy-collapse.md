---
title: Priority between conflicting instructions
status: ongoing
tags:
  - AI Safety
  - Instruction Following
  - Model Behavior
order: 2
visible: true
anchor: instruction-hierarchy
---

When instructions disagree, a model should follow the one with higher priority.
Otherwise it is not safe to use in a real service. We study whether this priority
holds when several instructions conflict, and if it does not, why.
