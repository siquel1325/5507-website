# 食势观察：网站源码与协作

本仓库用于队友持续修改网站的视觉设计、布局和交互。源码以现有线上网站为起点，包含完整页面、数据和内置封面资源，无需构建或安装依赖。

- [协作版网站预览](https://siquel1325.github.io/5507-website/)
- [现有已发布网站](https://siquel1325.github.io/5104final-xiaohongshu-food/)
- [课程提交的数据与处理代码](https://github.com/siquel1325/5507-final)

## 文件用途

|文件|用途|
|---|---|
|index.html|页面结构、标题、按钮和说明文字|
|style.css|颜色、字体、布局、卡片、移动端适配；视觉美化通常先修改此文件|
|app.js|搜索、筛选、排序、分页、收藏、弹窗及CSV导出|
|data.js|网站使用的笔记、主题及已采评论片段|
|assets/|按批次保存的内置封面图片与来源记录；整目录保留|
|tools/preview.mjs|可选的本地预览服务器，仅监听本机|
|tools/check.mjs|检查资源路径、JavaScript语法及当前数据完整性|

网站数据为590篇笔记，其中535篇通过相关性规则，55篇待复核；已采评论总数6979条。美化时保留这些数据及原帖关联。修改HTML元素ID或数据字段时，需同步检查app.js中的对应逻辑。

## 推荐协作方式：Fork、修改分支、Pull Request

1. **建立个人副本**：登录自己的GitHub账号，点击本仓库右上角Fork，将仓库复制到自己的账号。这一步只需做一次，不需要仓库所有者授予写入权限。
2. **下载可同步的版本**：在GitHub Desktop中选择File → Clone repository，选择自己账号下的Fork。不要把siquel1325的原仓库当作有直接写入权限的个人副本。
3. **创建修改分支**：从最新main建立分支，例如design/homepage或design/mobile。每轮独立修改使用一个新分支。
4. **修改并预览**：用编辑器或AI修改文件。双击根目录index.html可直接查看；或按下方说明启动本地服务器。检查桌面和手机布局，以及搜索、筛选、分页、收藏、弹窗与导出功能。
5. **上传到个人Fork**：在GitHub Desktop填写修改说明并Commit，再点击Publish branch或Push origin。此时只更新个人Fork，不会修改本仓库或现有网站。
6. **申请合并**：在GitHub点击Compare & pull request；确认目标为siquel1325/5507-website的main，来源为自己Fork中的修改分支。简述修改内容并附上页面截图或个人预览链接。
7. **确认并发布**：仓库所有者审核后点击Merge。main更新后，GitHub Pages自动发布协作版预览网站；进度见Actions。Pull Request尚未合并时，不会更新协作版网站。
8. **下一轮修改**：在个人Fork点击Sync fork更新main，再在GitHub Desktop中Fetch/Pull最新main，从它创建新的修改分支。若提示冲突，先解决冲突，再提交修改申请。

原仓库协作版链接是https://siquel1325.github.io/5507-website/。个人Fork的预览不会自动开启；如需分享合并前的在线效果，在个人Fork的Settings → Pages选择Deploy from a branch、main及/(root)，随后使用自己的预览地址。仅修改分支的代码不会自动出现在个人main预览中，可另选该分支作为个人Pages发布源。

## 本地预览与检查

直接双击index.html即可打开。若使用Node.js 18或以上，可在仓库根目录执行：

```sh
node tools/preview.mjs
```

然后打开http://127.0.0.1:5507/，按Ctrl+C停止。修改文件后刷新页面；无需npm install。

提交前执行：

```sh
node tools/check.mjs
```

该检查覆盖资源和数据完整性，不能替代页面外观和交互检查。搜索与收藏数据保存在浏览器中，本地预览、个人Fork预览和协作版网站的收藏互相独立。

## ZIP下载方式

不使用GitHub Desktop时，可以点击Code → Download ZIP，解压后修改，再将修改文件上传到自己Fork中的分支并发起Pull Request。ZIP本身没有Git版本信息，不能自动同步或直接更新本仓库；多轮协作优先使用上面的流程。

## 与现有网站的关系

本仓库main已配置GitHub Pages，合并后只更新协作版预览。原网站和课程数据仓库保持独立，修改不会自动覆盖它们。美化版本确认后，可将协作版链接作为新的网站入口，或另行将确认后的网页文件及assets同步到原网站仓库以保留原网址。

初始化源码来自siquel1325/5104final-xiaohongshu-food，提交76c7264de25df2f7b09928e29019dcee68bd6454；网页与数据文件在初始化时逐字节保持一致。本仓库不包含历史数据压缩包、课程报告或旧交付副本。

参考：[GitHub分支发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)、[Fork协作说明](https://docs.github.com/en/pull-requests/reference/forks)。
