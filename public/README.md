# VoidReach

废墟搜救软体机器人的双语项目展示。4 米原型已在实验室绕过障碍并回传视频；10 米现场版的功能与性能为设计目标，动画不是实测录像。网页、交互模拟、图片与字体均随包提供。网站为静态站点，解压后可直接预览，也可从 GitHub 仓库部署。

## 部署到 GitHub Pages

1. 把 ZIP 解压到一个空文件夹。将解压后的文件和子文件夹提交到仓库根目录，确保 `index.html` 与 `.nojekyll` 出现在仓库首页的文件列表中。上传时保留 `fonts/`、`img/` 和 `vendor/` 的目录结构。
2. 打开仓库的 **Settings → Pages**。在 **Build and deployment** 下，把 **Source** 设为 **Deploy from a branch**。
3. 选择存放这些文件的分支（通常为 `main`），目录选 **/ (root)**，然后点击 **Save**。
4. 在仓库的 **Actions** 中查看 Pages 部署结果。后续更新同一分支时，GitHub Pages 会重新部署。

无需安装依赖、运行构建命令或配置密钥。`.nojekyll` 让 Pages 直接发布静态文件。所有站内资源均使用相对路径，仓库名称可自定。

## 本地预览

解压后，用 Chrome、Edge 或 Firefox 打开 `index.html`。如果浏览器限制本地文件功能，可在解压目录运行 `python -m http.server 8000`，再在浏览器打开 `http://localhost:8000/`。

页面右上角可以切换语言。也可在页面路径后加 `?lang=zh` 或 `?lang=en`。首屏剖面动画示意布料从内部送到尖端并外翻，已展开的外壁基本不动。向下滚动进入实时 3D 模拟，支持 WebGL 的浏览器还可切换模拟热像。

## 图片来源

- `img/still-void.webp` 和 `img/rescue-kit.webp` 由内置图像生成工具制作，分别描绘橙色软体进入混凝土窄缝、便携基站在训练场外展开的概念场景。
- `img/still-hand.webp` 和 `img/still-thermal.webp` 由同一训练场景生成，分别示意摄像头看到的模拟人手和假色热像。
- 真实救援现场照片的出处及授权见网页图注。

## 第三方代码及字体

- Three.js r149 使用 MIT 许可证，见 [随包许可文件](vendor/three.LICENSE.txt)。
- 中文使用设备系统字体。Barlow Condensed 和 JetBrains Mono 使用 SIL Open Font License，参见 [Barlow Condensed](fonts/barlow-condensed.OFL.txt) 和 [JetBrains Mono](fonts/jetbrains-mono.OFL.txt) 随包许可文件。
