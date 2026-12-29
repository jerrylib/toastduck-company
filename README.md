# Toastduck Company

面向 company.toastduck.com 的静态企业站。使用 Node.js 24、pnpm 10.33.0 和 React 18。

## 开发与验证

    pnpm install --frozen-lockfile
    pnpm dev

发布前依次执行以下命令。测试读取最新的 dist，修改数据后需要重新构建。

    pnpm lint
    pnpm build
    pnpm test
    pnpm preview

构建运行 Vite 和 scripts/postbuild.mjs。检查覆盖入口 JS 体积、404、Sitemap、规范链接、JSON-LD 语法、产品 JSON、首屏型号与价格和独立型号页内链。旧站脚本 public/js 不参与 ESLint。

## 内容维护

- 电气产品在 src/config 下维护。新增系列时在 products.js 注册数据，并同步 product-catalog.js 中的品牌和型号。检查 product-seo.js 的品类说明。系列键区分大小写。
- 每行包含 orderId、model、price、showPrice、remark 和 url。规格使用竖线分隔。不要添加客户信息或非公开数据，目录会作为静态 JSON 发布。
- Vite 为每个系列产生带内容指纹的 JSON，开发服务器直接提供同样的数据。列表只读取数量，详情按需加载。静态首屏与浏览器共用 src/config/series.js 的分页大小。
- 精选型号在 scripts/featured.mjs 的 selection 中配置。仅添加有图片、规格、唯一订货号和商城映射的型号。核实 src/config/store-links.json 后再发布。静态和浏览器页面共用 src/components/sku.js。
- 电脑配件见 src/config/pc-parts-catalog.js，新闻见 public/news/data.json。
- 使用已有 GA4 配置。whatsapp_click 和 store_click 表示点击，generate_lead 仅在表单服务成功响应后发送。自定义参数仅包含来源和路径。上线后用 DebugView 核对事件。

## 部署

针对 master 的 PR 自动检查。推送至 master 后，检查通过的同一份 dist 由 GitHub Actions 发布到 gh-pages。仓库需启用 GitHub Pages 并允许部署任务写入该分支。
