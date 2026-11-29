
import React, { useEffect, useRef, useState } from "react";
import "./Arcade.css";

const avatars = [
  { id: "boy", name: "Alex", skin: "#D99C78", hair: "#49352E", outfit: "#69A9C0", accent: "#D9F0E8" },
  { id: "girl", name: "Mia", skin: "#E8B294", hair: "#70445D", outfit: "#E58DAA", accent: "#FFE2E9" },
  { id: "leo", name: "Leo", skin: "#A96D4D", hair: "#302822", outfit: "#82B89B", accent: "#D9F0DC" },
  { id: "luna", name: "Luna", skin: "#F0C3A2", hair: "#493B68", outfit: "#A995D1", accent: "#E9E0FF" }
];

const WIDTH = 900;
const HEIGHT = 320;
const GROUND = 267;

export default function Arcade() {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const [selected, setSelected] = useState(avatars[0]);
  const [status, setStatus] = useState("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem("sage-arcade-best") || 0);
    } catch {
      return 0;
    }
  });

  const jump = () => {
    const game = gameRef.current;

    if (!game || statusRef.current !== "playing") return;

    if (!game.player.jumping) {
      game.player.vy = -12.5;
      game.player.jumping = true;
    }
  };

  const statusRef = useRef("ready");

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const startGame = () => {
    gameRef.current = {
      player: {
        x: 105,
        y: GROUND - 48,
        w: 34,
        h: 48,
        vy: 0,
        jumping: false
      },
      obstacles: [],
      particles: [],
      speed: 5,
      score: 0,
      frame: 0,
      spawn: 85,
      over: false
    };

    setScore(0);
    statusRef.current = "playing";
    setStatus("playing");
  };

  useEffect(() => {
    if (status !== "playing") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const game = gameRef.current;

    let animation;
    let lastTime = 0;
    let elapsed = 0;

    const pixel = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), w, h);
    };

    const drawCharacter = () => {
      const p = game.player;
      const a = selected;
      const step = Math.floor(game.frame / 7) % 2;

      // Shadow
      ctx.fillStyle = "rgba(37, 68, 54, 0.12)";
      ctx.beginPath();
      ctx.ellipse(p.x + 17, GROUND + 2, 22, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      pixel(p.x + 7, p.y, 21, 9, a.hair);
      pixel(p.x + 4, p.y + 6, 7, 10, a.hair);
      pixel(p.x + 23, p.y + 5, 7, 9, a.hair);

      // Face
      pixel(p.x + 7, p.y + 8, 22, 16, a.skin);

      // Hair fringe
      pixel(p.x + 7, p.y + 5, 17, 6, a.hair);
      pixel(p.x + 23, p.y + 8, 5, 6, a.hair);

      // Eyes
      pixel(p.x + 23, p.y + 14, 3, 3, "#29433C");

      // Body
      pixel(p.x + 5, p.y + 25, 25, 15, a.outfit);
      pixel(p.x + 10, p.y + 27, 14, 3, a.accent);

      // Arms
      pixel(p.x + 1, p.y + 27 + step * 2, 6, 11, a.skin);
      pixel(p.x + 28, p.y + 28 - step * 2, 6, 10, a.skin);

      // Legs
      if (p.jumping) {
        pixel(p.x + 7, p.y + 40, 8, 8, "#42534A");
        pixel(p.x + 21, p.y + 39, 8, 8, "#42534A");
        pixel(p.x + 2, p.y + 45, 12, 4, "#F1EAE0");
        pixel(p.x + 20, p.y + 44, 12, 4, "#F1EAE0");
      } else {
        pixel(p.x + 8, p.y + 39, 7, step ? 7 : 9, "#42534A");
        pixel(p.x + 21, p.y + 39, 7, step ? 9 : 7, "#42534A");
        pixel(p.x + 4 + (step ? 4 : 0), p.y + 46, 12, 4, "#F1EAE0");
        pixel(p.x + 19 + (step ? 0 : 4), p.y + 46, 12, 4, "#F1EAE0");
      }
    };

    const drawMonster = (obstacle) => {
      const x = obstacle.x;
      const y = obstacle.y;

      // Monster shadow
      ctx.fillStyle = "rgba(37, 68, 54, 0.12)";
      ctx.beginPath();
      ctx.ellipse(x + 18, GROUND + 2, 21, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      if (obstacle.type === 1) {
        // Small forest monster
        pixel(x + 6, y, 23, 25, "#789E7C");
        pixel(x + 1, y + 7, 8, 15, "#789E7C");
        pixel(x + 26, y + 6, 9, 15, "#789E7C");
        pixel(x + 9, y - 5, 6, 9, "#789E7C");
        pixel(x + 21, y - 5, 6, 9, "#789E7C");
        pixel(x + 10, y + 10, 4, 5, "#243F36");
        pixel(x + 23, y + 10, 4, 5, "#243F36");
        pixel(x + 13, y + 19, 9, 3, "#E9E2D1");
        pixel(x + 7, y + 25, 8, 7, "#506E59");
        pixel(x + 22, y + 25, 8, 7, "#506E59");
      } else {
        // Tall monster
        pixel(x + 8, y, 25, 30, "#B58D79");
        pixel(x + 2, y + 9, 9, 17, "#B58D79");
        pixel(x + 30, y + 9, 9, 17, "#B58D79");
        pixel(x + 11, y - 7, 7, 10, "#B58D79");
        pixel(x + 24, y - 7, 7, 10, "#B58D79");
        pixel(x + 14, y + 11, 4, 5, "#423E39");
        pixel(x + 26, y + 11, 4, 5, "#423E39");
        pixel(x + 17, y + 22, 10, 3, "#F2E9D9");
        pixel(x + 12, y + 30, 9, 8, "#8E6D5F");
        pixel(x + 26, y + 30, 9, 8, "#8E6D5F");
      }
    };

    const drawBackground = () => {
      ctx.fillStyle = "#E9F0E9";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Soft hills
      ctx.fillStyle = "#DCE8DE";
      ctx.beginPath();
      ctx.moveTo(0, 215);
      ctx.quadraticCurveTo(170, 155, 340, 215);
      ctx.quadraticCurveTo(520, 255, 700, 195);
      ctx.quadraticCurveTo(820, 165, 900, 205);
      ctx.lineTo(900, 267);
      ctx.lineTo(0, 267);
      ctx.fill();

      // Floating clouds
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      for (let i = 0; i < 4; i++) {
        const x = (i * 250 - (game.frame * 0.3) % 1100 + 1100) % 1100;
        const y = 48 + (i % 2) * 32;
        ctx.fillRect(x, y, 38, 10);
        ctx.fillRect(x + 10, y - 8, 22, 9);
      }

      // Decorative trees
      for (let i = 0; i < 7; i++) {
        const x = (i * 170 - (game.frame * 0.8) % 1050 + 1050) % 1050;
        pixel(x, 214, 5, 20, "#9DAF94");
        pixel(x - 8, 200, 22, 17, "#AEC6A8");
        pixel(x - 3, 191, 13, 13, "#C3D5BA");
      }

      // Ground
      pixel(0, GROUND, WIDTH, 3, "#91AA92");
      pixel(0, GROUND + 3, WIDTH, HEIGHT - GROUND, "#D5E2D6");

      // Moving ground details
      for (let i = 0; i < 25; i++) {
        const x = (i * 47 - (game.frame * game.speed) % WIDTH + WIDTH) % WIDTH;
        pixel(x, 285 + (i % 3) * 7, 12, 2, "#B4CBB8");
      }
    };

    const collide = (a, b) => {
      return (
        a.x + 7 < b.x + b.w - 5 &&
        a.x + a.w - 5 > b.x + 5 &&
        a.y + 5 < b.y + b.h - 3 &&
        a.y + a.h > b.y + 3
      );
    };

    const endGame = () => {
      game.over = true;
      statusRef.current = "over";
      setStatus("over");

      const finalScore = Math.floor(game.score);
      setScore(finalScore);

      setBest(previous => {
        const next = Math.max(previous, finalScore);
        try {
          localStorage.setItem("sage-arcade-best", String(next));
        } catch {}
        return next;
      });
    };

    const update = (delta) => {
      const factor = Math.min(delta / 16.67, 2);
      game.frame += factor;

      const p = game.player;

      // Gravity and jumping
      p.y += p.vy * factor;
      p.vy += 0.65 * factor;

      if (p.y >= GROUND - p.h) {
        p.y = GROUND - p.h;
        p.vy = 0;
        p.jumping = false;
      }

      // Score and speed
      game.score += factor * 0.12;
      game.speed = Math.min(5 + game.score / 180, 11);

      // Spawn monsters
      game.spawn -= factor;

      if (game.spawn <= 0) {
        const type = Math.random() > 0.45 ? 1 : 2;
        const h = type === 1 ? 32 : 38;

        game.obstacles.push({
          x: WIDTH + 20,
          y: GROUND - h,
          w: 38,
          h,
          type
        });

        game.spawn = 75 + Math.random() * 55 - game.speed * 2;
      }

      game.obstacles.forEach(obstacle => {
        obstacle.x -= game.speed * factor;

        if (collide(p, obstacle)) {
          endGame();
        }
      });

      game.obstacles = game.obstacles.filter(
        obstacle => obstacle.x > -60
      );

      // Update score display periodically
      if (Math.floor(game.score) !== Math.floor(game.score - factor * 0.12)) {
        setScore(Math.floor(game.score));
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      drawBackground();

      game.obstacles.forEach(drawMonster);
      drawCharacter();

      // Small progress indicator
      ctx.fillStyle = "rgba(46, 79, 62, 0.12)";
      ctx.fillRect(0, 0, WIDTH, 3);
      ctx.fillStyle = "#719B80";
      ctx.fillRect(0, 0, (game.score % 100) * (WIDTH / 100), 3);
    };

    const loop = (timestamp) => {
      if (statusRef.current !== "playing") return;

      const delta = lastTime ? timestamp - lastTime : 16.67;
      lastTime = timestamp;

      elapsed += delta;

      update(Math.min(delta, 33));
      draw();

      if (elapsed >= 100) {
        elapsed = 0;
      }

      if (!game.over) {
        animation = requestAnimationFrame(loop);
      }
    };

    animation = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animation);
  }, [status, selected]);

  useEffect(() => {
    const handleKey = (event) => {
      if (
        event.code === "Space" ||
        event.code === "ArrowUp" ||
        event.code === "KeyW"
      ) {
        event.preventDefault();

        if (statusRef.current === "ready" || statusRef.current === "over") {
          return;
        }

        jump();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [selected]);

  return (
    <section className="arcade-section" id="arcade">
      <div className="arcade-container">

        <div className="arcade-heading">
          <div>
            <div className="arcade-eyebrow">
              <span className="arcade-dot" />
              06 — INTERACTIVE DEVELOPMENT
            </div>

            <h2>
              A little room
              <br />
              <em>to play.</em>
            </h2>
          </div>

          <p>
            Not everything has to be serious.
            A small experiment in pixels, movement
            and a little friendly competition.
          </p>
        </div>

        <div className="arcade-machine">

          <div className="arcade-topbar">
            <div className="arcade-brand">
              <span>◒</span> DEV/ARCADE
            </div>

            <div className="arcade-live">
              <span /> READY TO PLAY
            </div>
          </div>

          <div className="arcade-intro">
            <div>
              <span className="arcade-small-label">
                THE FOREST RUN
              </span>
              <h3>Run. Jump. Survive.</h3>
              <p>
                The monsters are getting closer.
                How far can you make it?
              </p>
            </div>

            <div className="arcade-scores">
              <div>
                <span>YOUR SCORE</span>
                <strong>{String(score).padStart(4, "0")}</strong>
              </div>
              <div>
                <span>PERSONAL BEST</span>
                <strong>{String(best).padStart(4, "0")}</strong>
              </div>
            </div>
          </div>

          <div className="arcade-game">
            <canvas
              ref={canvasRef}
              width={WIDTH}
              height={HEIGHT}
              aria-label="Forest Run arcade game"
              onPointerDown={() => {
                if (statusRef.current === "playing") jump();
              }}
            />

            {status !== "playing" && (
              <div className="arcade-overlay">
                {status === "ready" ? (
                  <>
                    <div className="arcade-overlay-icon">✦</div>
                    <h3>Ready, {selected.name}?</h3>
                    <p>Your adventure starts here.</p>
                    <button onClick={startGame}>
                      START RUNNING <span>↗</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="arcade-overlay-icon">✕</div>
                    <h3>Oh no! Caught by a monster.</h3>
                    <p>You scored {score} points. Give it another try?</p>
                    <button onClick={startGame}>
                      TRY AGAIN <span>↗</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="arcade-controls">
            <span>
              <kbd>SPACE</kbd> OR <kbd>↑</kbd> TO JUMP
            </span>
            <span>TOUCH THE GAME TO JUMP ON MOBILE</span>
          </div>

          <div className="arcade-character-select">
            <div className="character-label">
              <div>
                <span className="arcade-small-label">CHOOSE YOUR CHARACTER</span>
                <p>Pick your running companion.</p>
              </div>
              <span className="character-count">04 AVATARS</span>
            </div>

            <div className="avatar-grid">
              {avatars.map((avatar) => (
                <button
                  key={avatar.id}
                  className={`avatar-option ${
                    selected.id === avatar.id ? "active" : ""
                  }`}
                  onClick={() => {
                    if (statusRef.current !== "playing") {
                      setSelected(avatar);
                    }
                  }}
                  disabled={status === "playing"}
                >
                  <span
                    className="avatar-preview"
                    style={{ "--avatar-color": avatar.color }}
                  >
                    <span className="avatar-hair" style={{ background: avatar.hair }} />
                    <span className="avatar-face" style={{ background: avatar.skin }}>
                      <i />
                      <i />
                    </span>
                    <span className="avatar-body" style={{ background: avatar.outfit }} />
                  </span>
                  <span className="avatar-name">{avatar.name}</span>
                  {selected.id === avatar.id && (
                    <span className="avatar-check">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="arcade-bottom">
            <span>BUILT WITH CURIOSITY & A LITTLE PIXEL MAGIC.</span>
            <span>GAME 001 / FOREST RUN</span>
          </div>
        </div>

        <div className="arcade-note">
          <span>✳</span>
          <p>
            A tiny experiment in game development.
            More adventures coming soon.
          </p>
        </div>

      </div>
    </section>
  );
}