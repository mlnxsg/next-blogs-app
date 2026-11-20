# Next Blogs App

一个基于 Next.js 构建的博客链接分享与阅读管理应用。用户可以注册登录、分享博客文章链接、浏览和点赞其他用户分享的内容，并通过个人阅读清单管理待读和已读文章。

**在线体验：** [https://next-blogs-app.vercel.app](https://next-blogs-app.vercel.app)

**项目地址：** [GitHub](https://github.com/mlnxsg/next-blogs-app)

## 功能介绍

- **用户认证：** 支持用户注册、登录和退出登录。
- **博客分享：** 登录用户可以提交博客标题、作者和文章链接。
- **内容浏览：** 浏览博客列表、按标题搜索，并按照点赞数排序。
- **互动功能：** 对感兴趣的博客进行点赞。
- **用户主页：** 查看用户资料及其分享的博客。
- **阅读清单：** 收藏博客链接，区分待读和已读状态，并标记已读。
- **个人中心：** 管理个人信息、阅读清单及 API Token。

## 技术栈

| 技术 | 说明 |
| --- | --- |
| Next.js 16 | App Router、Server Components、Server Actions |
| React 19 | UI 组件与交互 |
| TypeScript | 类型安全 |
| Tailwind CSS 4 | 样式与布局 |
| NextAuth.js 5 | 用户认证与会话管理 |
| Drizzle ORM | 数据库模型与数据操作 |
| Neon PostgreSQL | 云端数据库 |
| MDX | 首页内容管理 |
| Playwright | E2E 自动化测试 |
| Vercel | 部署与托管 |

## 项目结构

```text
.
├── app/
│   ├── actions/       # Server Actions
│   ├── blogs/         # 博客列表、详情与创建
│   ├── users/         # 用户列表与个人主页
│   ├── me/            # 个人中心与阅读清单
│   ├── components/    # 共享 UI 组件
│   └── services/      # 业务逻辑与数据查询
├── db/
│   ├── index.ts       # 数据库连接
│   └── schema.ts      # 数据库模型
├── drizzle/           # Drizzle 数据库迁移文件
├── tests/             # 自动化测试
├── auth.ts            # NextAuth 配置
└── package.json
```

## 本地运行

### 环境要求

- Node.js
- npm
- PostgreSQL 数据库（项目使用 Neon）

### 安装依赖

```bash
npm install
```

### 配置环境变量

在项目根目录创建 `.env.local`：

```env
DATABASE_URL="你的 PostgreSQL 数据库连接地址"
AUTH_SECRET="你的 NextAuth 密钥"
```

### 初始化数据库

```bash
npx drizzle-kit push
```

### 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 测试与代码检查

运行 ESLint：

```bash
npm run lint
```

运行 Playwright E2E 测试：

```bash
npm run test:e2e
```

启动 Playwright 交互式测试界面：

```bash
npm run test:e2e:ui
```

## 部署

项目部署在 Vercel，使用 Neon PostgreSQL 提供数据库服务。部署时需要配置相应的数据库连接和认证环境变量。