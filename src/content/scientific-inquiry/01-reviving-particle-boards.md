---
title: 'Reviving discontinued Particle boards'
---

![A Particle Boron dev board with its antenna attached](./particle-boron.jpg)

I had a hunch that I could write a patch to get Bluetooth working on Particle boards, so I tried it. My idea was a small shim that enabled only the bare minimum, paired with a library, so it wouldn't take up much storage. That worked really well.

Atom started the same way. I had a hunch that I could get over-the-air updates working on discontinued Particle boards and bring them back to life. I'm very proud of that. Atom ended up working very differently than I expected, though. I thought I would have to build my own device OS with the same abstractions Particle uses. Instead, I'm running Zephyr RTOS. I might still build my own, because I don't like Zephyr, but I haven't needed to. Atom is running in production, and it works.
