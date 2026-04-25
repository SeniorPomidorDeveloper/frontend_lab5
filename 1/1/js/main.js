import { Application, Graphics } from 'pixi.js';

const app = new Application();

await app.init({
  resizeTo: window,
  background: '#f5f5f5'
});

document.body.appendChild(app.canvas);

const rectangle = new Graphics();
rectangle.rect(-75, -50, 150, 100);
rectangle.fill('#e74c3c');
rectangle.x = app.screen.width / 2;
rectangle.y = app.screen.height / 2;

app.stage.addChild(rectangle);

app.ticker.add((time) => {
  rectangle.rotation += 0.02 * time.deltaTime;
});

window.addEventListener('resize', () => {
  rectangle.x = app.screen.width / 2;
  rectangle.y = app.screen.height / 2;
});
