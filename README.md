# 食势观察：网站美化协作指南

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

## 第一步：建立个人副本（只需一次）

修改者登录个人GitHub账号，打开本仓库，点击右上角 **Fork → Create fork**，将仓库复制到个人账号。

完成后会得到 `个人用户名/5507-website`。后续先把改动上传到这个个人副本，再申请合并到 `siquel1325/5507-website`。无需提供账号密码，也无需获得原仓库的直接写入权限。

## 第二步：将个人副本下载到电脑（只需一次）

安装并登录GitHub Desktop，在 **File → Clone repository** 中选择个人账号下的 `5507-website`，设置保存位置，点击 **Clone**。也可在URL选项卡填写个人Fork的地址。

如果出现Fork用途选项，选择 **To contribute to the parent project**，表示向原项目提交修改。

## 第三步：创建修改分支

在GitHub Desktop中选择个人副本，切换到最新的 **main**，通过 **Current Branch → New Branch** 创建分支，例如 `design/homepage` 或 `design/mobile`。

每轮独立修改使用一个新分支，不需要重新Fork仓库。

## 第四步：修改并在本地预览

用编辑器或AI打开克隆到电脑的整个项目文件夹，在该文件夹内修改并保存文件。颜色、字体、间距和布局主要修改 `style.css`，页面结构修改 `index.html`，交互功能修改 `app.js`。

双击根目录的 **index.html** 查看效果；保存修改后刷新浏览器。也可使用下方本地预览服务器。提交前检查桌面和手机布局，以及搜索、筛选、分页、收藏、弹窗和导出功能。

## 第五步：上传到个人Fork

返回GitHub Desktop，在 **Changes** 中检查变更文件，在 **Summary** 填写修改说明，例如“调整首页配色及手机端卡片布局”，点击 **Commit to 当前分支名**。

随后点击 **Publish branch**（首次上传该分支）或 **Push origin**（继续上传已有分支）。

**Commit仅保存电脑上的版本；Publish branch或Push origin才会上传到GitHub。此时更新的是个人Fork，协作仓库和网站尚未更新。**

## 第六步：提交合并申请（Pull Request）

打开GitHub上的个人Fork，选择本轮修改分支，点击 **Compare & pull request**。若未出现提示，可在 **Pull requests → New pull request** 中选择跨Fork比较。

核对合并方向：

|选项|应选择的内容|
|---|---|
|base repository（接收修改的仓库）|`siquel1325/5507-website`|
|base（接收修改的分支）|`main`|
|head repository（修改来源仓库）|个人账号下的 `5507-website`|
|compare（修改来源分支）|本轮修改分支，例如 `design/homepage`|

填写标题、修改内容及页面截图，点击 **Create pull request**。

如果同一份申请需要继续调整，在原修改分支继续修改、Commit并Push，改动会自动追加到该申请，无需重复创建。

## 第七步：合并与发布

**修改者负责提交Pull Request；仓库维护者负责检查改动并执行Merge。** 申请显示 **Merged** 后，改动进入协作仓库的main分支，GitHub Pages自动更新[协作版网站](https://siquel1325.github.io/5507-website/)，发布进度在仓库 **Actions** 中查看。

仅上传个人Fork或创建Pull Request，不会更新协作版网站。合并前如需展示效果，可提供截图，或按下方说明开启个人Fork的在线预览。

## 第八步：下一轮修改

上一轮合并后，在GitHub个人Fork的 **main** 分支点击 **Sync fork → Update branch**，同步协作仓库最新内容。

回到GitHub Desktop，切换到 **main**，点击 **Fetch origin**；如出现 **Pull origin**，继续点击以下载更新。随后从更新后的main创建新分支，重复第四至第七步。遇到冲突时先处理冲突并保留已有工作，不直接丢弃修改。

协作版链接见上方“协作版网站预览”。个人Fork的预览不会自动开启；如需分享合并前的在线效果，在个人Fork的Settings → Pages选择Deploy from a branch、main及/(root)，随后使用自己的预览地址。仅修改分支的代码不会自动出现在个人main预览中，可另选该分支作为个人Pages发布源。

## 本地预览与检查

直接双击index.html即可打开。若使用Node.js 18或以上，可在仓库根目录执行：

```sh
node tools/preview.mjs
```

然后打开[本地预览](http://127.0.0.1:5507/)，按Ctrl+C停止。修改文件后刷新页面；无需npm install。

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
