# CLAIER-張 个人作品集

保留原网站首页结构、背景着色器、滚动相机、六件作品螺旋展示与页面转场；用个人作品替换原有图片和文字位置。品牌为 CLAIER-張，中央模型为 3D C。网站已公开上线：[打开作品集](https://claier-zhang-portfolio.aware-pear-9948.chatgpt.site)。源码仓库保持私人。

## 启动

需要 Node.js 20 以上，无需 npm install。在本目录运行：

```sh
npm run dev
```

打开 http://127.0.0.1:18762/ 。Windows 可双击 start-dev.cmd。修改 src 或 public 后刷新预览。

```sh
npm run build
npm run preview
```

## 内容与修改位置

- 首页：src/pages/index.html。原版 News 区域展示个人理念与项目索引；六个 data-top_works_item 对应螺旋图片。
- 19 个项目：src/content/projects.json；详细页面在 src/pages/works/detail/。
- 原版作品列表及分类：src/pages/works/。
- 工作经历与简历：src/pages/work/index.html。
- 共享页首页尾：src/components/Header.html、Footer.html。
- 用户确认的展示图：public/portfolio/presentation-covers/；原资料选图：public/portfolio/selected-images/。
- 字标与 C：public/claier/；3D 几何在主脚本内的 createClaierCGeometry。
- 原版交互脚本和样式：src/scripts/published/、src/styles/published/。

JSON 是内容索引，当前静态页面不会由它自动生成。修改项目时需同步对应 HTML。不要直接编辑 dist，它会在构建时覆盖。

首页直接使用原版样式。custom.css 保留简历等个人资料页面所需样式，不覆盖原版首页布局。主脚本的 emdashImageUrl 对 /portfolio/ 本地图片直接返回路径，避免错误转换为不存在的 CMS 图片。

## 验证

27 个主要路由、页面本地链接及图片通过检查；六张首页螺旋纹理分别通过 HTTP 检查。已在浏览器验证首屏、螺旋滚动、作品封面跳转及原版详情轮播。检查记录见 docs/portfolio-verification.json 和 docs/homepage-restoration.json。

这是基于公开前端构建文件整理的可编辑项目，不包含原作者未公开的后端或开发仓库。第三方授权仍保存在 license 页面，页尾已移除技术鸣谢入口。

内容更新：烫记 × 泓采用用户指定封面；AIHUB 与全景工作台独立展示；移除餐饮商学院及营运管理分类；七炭河两套空间设计保留各自完整 PDF 入口。

最新分类：品牌企划 7、项目与策划 4、空间与商业规划 2、程序开发 6。七炭河菜品摄影独立成案，展示 20 张照片；两套空间设计各自展示 12 张资料图及对应完整 PDF。盛和天下和营运管理案例已撤下。页尾动画字形改为 CLAIER-張，保留原有动画时间线。

19 个项目共编排 200 张详情展示图片（不含封面）。多数品牌、空间与策划案例展示 10–13 页资料；两款教育产品各保留 3 张展示图并新增 10 张 PPT 原页。新增图片位于 public/portfolio/case-pages/，软件功能示意图及开发截图位于 public/portfolio/feature-boards/。AIHUB、全景工作台、多 AI 工作台文案依据开发记录整理；悟空会采用 3 张官方高清图和 2 张功能示意图。功能示意图明确区别于实际运行截图，软件当前验证范围在案例文字中说明。来源记录见 docs/software-content-sources.json，数量核对见 docs/expanded-gallery-verification.json。

已撤下政企来访与漠河—加林达项目；旧项目链接转至项目与策划分类，作品导航与轮播同步更新。

项目按独立方案归档：一个 PPT／PDF 对应一个展示详情页。七炭河品牌 VIS 与品牌文化规划已拆分，两套空间方案保持独立。每个案例的原始方案来源记录在 src/content/projects.json 的 source_document 字段，核对表见 docs/project-source-verification.json。


## 在线访问与完整克隆

- 公开网站：https://claier-zhang-portfolio.aware-pear-9948.chatgpt.site
- 私人源码仓库：https://github.com/clover836583284/claier-portfolio

网站由 OpenAI Sites 托管，不依赖本机预览服务。

两份大型 PDF 使用 Git LFS 保存完整原件。安装 Git LFS 并登录有权限的 GitHub 账号后：

```sh
git lfs install
git clone https://github.com/clover836583284/claier-portfolio.git
cd claier-portfolio
git lfs pull
npm run dev
```

线上只对两份 PDF 使用压缩副本，保留全部页数和文字。页面、3D 资源、动画和交互代码保持一致。当前 GitHub 备份与 Sites 发布为两个独立操作，推送 GitHub 不会自动重新发布 Sites；更新后需重新构建并发布。
