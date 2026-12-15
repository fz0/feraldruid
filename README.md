# Feral Druid · 潜藏野性

[feraldruid.com](https://feraldruid.com/) 是魔兽世界野性德鲁伊主题站。直接打开 `index.html` 即可体验，无需构建。也可以在仓库根目录运行 `python3 -m http.server --bind 127.0.0.1`，访问 [本地预览](http://127.0.0.1:8000/)。

- 通过底部头像直接变形，也可以打开形态图鉴预览后再切换。
- [潜行技能图标](img/icons/ASSETS.md) 会随状态切换。潜行时猫德在石台上留下一道淡影，再次使用技能或摸猫即可现身。闲置 20 秒后再摸摸它，会看到不同的回答。
- 林间手记是猫德视角的原创短篇。手记和图鉴均支持左右方向键，按 Esc 关闭。
- [《林间夜曲 · 月下潜行》](audio/nocturne.mp3) 是为本站创作的纯器乐曲，时长 3 分 23 秒。首次点按播放时加载，循环播放。切到后台会暂停，返回后从原处继续。开启音乐后，摸猫还能听到由 Web Audio 合成的呼噜声。手机端可轻点顶部声波图标开启。

## 维护

[插画与题字](img/moonlight/ASSETS.md) 存放在 `img/moonlight/`。主画面、图鉴和头像共享同一组插画。形态名、图鉴文字和摸猫台词位于 `js/moonlight.js`。林间手记位于 `index.html`。

字体从 Google Fonts 的 [Cinzel](https://github.com/google/fonts/tree/main/ofl/cinzel) 和 [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 提取，许可证保存在 `fonts/`。新增汉字会使用系统字体回退。若要更新中文子集，可在装有 FontTools 和 Brotli 的环境中用以下命令从上游可变字体生成。

```sh
cat index.html js/*.js | pyftsubset 'NotoSerifSC[wght].ttf' --text-file=/dev/stdin --flavor=woff2 --output-file=fonts/forest-song.woff2
```
