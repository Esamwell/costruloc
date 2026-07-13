import kaboom from 'kaboom';

export function initGame(container) {
  const k = kaboom({
    root: container,
    width: window.innerWidth,
    height: window.innerHeight,
    background: [255, 255, 255], // Pure white background to blend with image white background
    global: false,
  });

  k.loadSprite("princess", "/princess_processed.png");
  k.loadSprite("grass", "/grass_processed.png");

  k.scene("main", () => {
    // Generate the level layout
    // Use large spacing to make the journey feel like a story
    const LEVEL = [
      "                                                                                                                                                                                                            ",
      "                                                                                                                                                                                                            ",
      "                                                                                                                                                                                                            ",
      "                                                                                                                                                                                                            ",
      "                                                                                                                                                                                                            ",
      "                                                                         =======                                                                                                                            ",
      "                             ====                                                                                                                                                                           ",
      "                                                                                                                 ====                                                                                       ",
      "           ====                                ====                                                                                                                                                         ",
      "                                                                                                                                                                                                         *",
      "============================================================================================================================================================================================================="
    ];

    const levelConf = {
      tileWidth: 64,
      tileHeight: 64,
      pos: k.vec2(0, k.height() - 64 * 11),
      tiles: {
        "=": () => [
          k.sprite("grass"),
          k.area(),
          k.body({ isStatic: true }),
          k.anchor("bot"),
        ],
        "*": () => [
          k.rect(10, k.height() * 2), // invisible goal wall
          k.opacity(0),
          k.area(),
          k.anchor("bot"),
          "goal"
        ]
      }
    };

    const level = k.addLevel(LEVEL, levelConf);

    const player = k.add([
      k.sprite("princess"),
      k.pos(100, 100),
      k.area(),
      k.body(),
      k.anchor("center"),
    ]);

    const SPEED = 400;
    const JUMP_FORCE = 850;

    k.setGravity(1800);

    // Camera follows player smoothly
    player.onUpdate(() => {
      k.camPos(player.pos.x + 250, k.height() / 2);
      if (player.pos.y > k.height() + 200) {
        player.pos = k.vec2(player.pos.x - 200, 0); // respawn a bit before
      }
    });

    // Desktop Controls
    k.onKeyDown("left", () => {
      player.move(-SPEED, 0);
    });

    k.onKeyDown("right", () => {
      player.move(SPEED, 0);
    });

    k.onKeyPress("space", () => {
      if (player.isGrounded()) {
        player.jump(JUMP_FORCE);
      }
    });
    
    k.onKeyPress("up", () => {
      if (player.isGrounded()) {
        player.jump(JUMP_FORCE);
      }
    });

    // Mobile / Mouse Controls
    // Click left third of screen to go left, right third to go right
    // Click middle or top to jump
    k.onUpdate(() => {
      if (k.isMouseDown()) {
        const x = k.mousePos().x;
        if (x < k.width() / 4) {
          player.move(-SPEED, 0);
        } else if (x > (k.width() * 3) / 4) {
          player.move(SPEED, 0);
        }
      }
    });

    k.onMousePress(() => {
      const pos = k.mousePos();
      // Jump if tapping center screen or upper screen
      if ((pos.x > k.width() / 4 && pos.x < (k.width() * 3) / 4) || pos.y < k.height() / 2) {
        if (player.isGrounded()) {
          player.jump(JUMP_FORCE);
        }
      }
    });

    // Story Signs (floating text)
    const addSign = (x, y, textMsg, bold = false) => {
      k.add([
        k.text(textMsg, { size: 28, font: "sans-serif", align: "center", width: 500 }),
        k.pos(x, y),
        k.color(29, 29, 31), // Apple's ink color
        k.anchor("center"),
      ]);
    };

    addSign(600, k.height() - 300, "A jornada da Princesa Lorena...");
    addSign(1400, k.height() - 250, "Nossa história começou no Tinder.");
    addSign(2300, k.height() - 400, "Mas aí... você sumiu do nada!\nAchei que tinha me bloqueado para sempre.");
    addSign(3300, k.height() - 200, "Até que você apareceu 2 horas depois...\nEra só um bloqueio do aplicativo! rs");
    addSign(4400, k.height() - 350, "Sendo sincero, eu não ia falar com você mais.");
    addSign(5400, k.height() - 250, "Mas algo dentro de mim\nme tocou para te responder.");
    addSign(6500, k.height() - 450, "E que bom que eu respondi.\nDesde então, nunca mais nos desgrudamos.");
    addSign(7600, k.height() - 250, "Eu sinto isso muito forte...\nFoi um verdadeiro encontro de almas.\nNão sei explicar.");
    addSign(8600, k.height() - 300, "Vá em frente.");

    // Help UI
    k.add([
      k.text("Use as setas para mover e Espaço para pular\n(No celular: toque nas bordas para andar, meio para pular)", { size: 16 }),
      k.pos(20, 20),
      k.fixed(),
      k.color(100, 100, 100),
    ]);

    player.onCollide("goal", () => {
      k.go("win");
    });
  });

  k.scene("win", () => {
    k.add([
      k.text("Princesa Lorena,\n\nPassar o resto da vida com você\né a melhor decisão da minha vida.\n\nEu te amo!", {
        size: 40,
        font: "sans-serif",
        align: "center",
      }),
      k.pos(k.center()),
      k.anchor("center"),
      k.color(29, 29, 31), // Apple ink color
    ]);
  });

  k.go("main");
}
