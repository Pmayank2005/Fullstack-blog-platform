import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import bcrypt from 'bcryptjs';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@blogplatform.com',
      username: 'admin',
      password: adminPassword,
      role: 'ADMIN',
      bio: 'Platform administrator and content curator.',
    },
  });

  const userPassword = await bcrypt.hash('user123', 12);
  const user1 = await prisma.user.create({
    data: {
      email: 'Mayank@example.com',
      username: 'Mayank',
      password: userPassword,
      bio: 'Full-stack developer passionate about JavaScript and open source.',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'janesmith@example.com',
      username: 'janesmith',
      password: userPassword,
      bio: 'Tech writer and software engineer. Love building things that matter.',
    },
  });

  const posts = await Promise.all([
    prisma.post.create({
      data: {
        title: 'Getting Started with React and Vite',
        slug: 'getting-started-with-react-and-vite',
        content: `React combined with Vite provides an incredibly fast development experience. Vite leverages native ES modules in the browser and uses esbuild for blazing fast HMR (Hot Module Replacement).

## Why Vite?

Traditional bundlers like Webpack need to process your entire application before serving it. Vite takes a different approach — it serves your source code over native ESM, letting the browser handle the imports.

## Setting Up

Getting started is simple:

\`\`\`bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
\`\`\`

## Key Benefits

1. **Lightning-fast HMR** — Changes reflect instantly
2. **Optimized builds** — Uses Rollup under the hood
3. **Plugin ecosystem** — Compatible with Rollup plugins
4. **TypeScript support** — Out of the box (though we use JS here)

The developer experience improvement is dramatic. What used to take 10+ seconds now takes milliseconds.`,
        excerpt: 'Learn how to set up a modern React development environment with Vite for lightning-fast builds and HMR.',
        authorId: user1.id,
        published: true,
      },
    }),
    prisma.post.create({
      data: {
        title: 'Building Scalable APIs with Express and Prisma',
        slug: 'building-scalable-apis-with-express-and-prisma',
        content: `Express.js remains the most popular Node.js web framework for good reason — it's minimal, flexible, and has a massive ecosystem. When paired with Prisma ORM, you get type-safe database queries with an excellent developer experience.

## Architecture Matters

A well-structured API separates concerns into layers:

- **Routes** — Define endpoints and wire middleware
- **Controllers** — Handle HTTP request/response
- **Services** — Contain business logic
- **Models** — Define data shapes (Prisma schema)

## Prisma Setup

Prisma uses a declarative schema that defines your database models:

\`\`\`prisma
model Post {
  id        String   @id @default(uuid())
  title     String
  content   String
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
}
\`\`\`

## Why This Architecture?

1. **Testability** — Services can be tested without HTTP
2. **Reusability** — Services can be used in CLI tools, cron jobs, etc.
3. **Maintainability** — Changes are localized to specific layers
4. **Scalability** — Easy to add new features without modifying existing code`,
        excerpt: 'Learn professional API architecture patterns using Express.js and Prisma ORM for production applications.',
        authorId: user1.id,
        published: true,
      },
    }),
    prisma.post.create({
      data: {
        title: 'JWT Authentication — A Complete Guide',
        slug: 'jwt-authentication-complete-guide',
        content: `JSON Web Tokens (JWT) are the standard for stateless authentication in modern web applications. Understanding how they work is crucial for any full-stack developer.

## How JWT Works

1. User sends credentials (email + password)
2. Server validates credentials
3. Server generates a signed JWT containing user info
4. Client stores the token (localStorage, httpOnly cookie)
5. Client sends token in Authorization header on each request
6. Server verifies the token signature

## Token Structure

A JWT has three parts separated by dots:

\`\`\`
header.payload.signature
\`\`\`

- **Header** — Algorithm and token type
- **Payload** — User data (claims)
- **Signature** — Ensures token hasn't been tampered with

## Security Best Practices

- Use strong secrets (at least 256 bits)
- Set reasonable expiration times
- Never store sensitive data in the payload
- Use HTTPS in production
- Implement token refresh for better UX
- Hash passwords with bcrypt (cost factor 12+)

## Common Pitfalls

- Storing tokens in localStorage (vulnerable to XSS)
- Not validating token expiration
- Using weak secrets
- Not invalidating tokens on password change`,
        excerpt: 'A comprehensive guide to implementing JWT authentication securely in Node.js applications.',
        authorId: user2.id,
        published: true,
      },
    }),
    prisma.post.create({
      data: {
        title: 'React Query — Server State Management Done Right',
        slug: 'react-query-server-state-management',
        content: `React Query (TanStack Query) fundamentally changes how we think about data fetching in React. Instead of treating server data as client state, it treats it as what it is — a cache of remote data.

## The Problem with Traditional Approaches

Storing server data in Redux or Context creates several issues:

- Manual cache invalidation
- Stale data across components
- Complex loading/error state management
- No automatic refetching
- Duplicated data fetching logic

## React Query's Approach

React Query provides:

- **Automatic caching** — Fetched data is cached by query key
- **Background refetching** — Data stays fresh automatically
- **Optimistic updates** — UI updates before server confirms
- **Pagination** — Built-in support for paginated queries
- **Mutations** — Create/update/delete with automatic cache invalidation

## Example

\`\`\`jsx
function Posts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.get('/posts'),
  });
  
  if (isLoading) return <Skeleton />;
  if (error) return <ErrorState />;
  
  return <PostList posts={data} />;
}
\`\`\`

This is the future of data fetching in React. Once you use React Query, you'll never go back to manual fetching.`,
        excerpt: 'Discover why React Query is the best solution for managing server state in React applications.',
        authorId: user2.id,
        published: true,
      },
    }),
    prisma.post.create({
      data: {
        title: 'Tailwind CSS — Utility-First CSS That Actually Works',
        slug: 'tailwind-css-utility-first',
        content: `Tailwind CSS has taken the frontend world by storm. Its utility-first approach might seem counterintuitive at first, but once you get used to it, traditional CSS feels painfully slow.

## Why Utility-First?

Traditional CSS leads to:

- Naming fatigue (BEM, OOCSS, SMACSS)
- Dead CSS accumulation
- Specificity battles
- Context switching between HTML and CSS files

Tailwind eliminates all of these by providing utility classes that you compose directly in your markup.

## Responsive Design

Tailwind's responsive modifiers make mobile-first design trivial:

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Responsive grid that adapts from 1 to 3 columns -->
</div>
\`\`\`

## Customization

Tailwind is fully customizable through tailwind.config.js:

\`\`\`js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a5f',
        },
      },
    },
  },
};
\`\`\`

## Production Optimization

Tailwind automatically tree-shakes unused utilities, resulting in tiny CSS bundles. A typical production build is under 10KB gzipped.`,
        excerpt: 'Learn why Tailwind CSS has become the go-to styling solution for modern web applications.',
        authorId: admin.id,
        published: true,
      },
    }),
    prisma.post.create({
      data: {
        title: 'Production Deployment — From Development to Live',
        slug: 'production-deployment-guide',
        content: `Deploying a full-stack application involves more than just pushing code. You need to consider environment configuration, database migrations, security headers, monitoring, and more.

## Deployment Checklist

### Backend
- [ ] Set NODE_ENV to production
- [ ] Use strong JWT secrets
- [ ] Configure CORS for your domain
- [ ] Set up rate limiting
- [ ] Enable Helmet security headers
- [ ] Configure database connection pooling
- [ ] Set up logging and monitoring

### Frontend
- [ ] Build with production optimizations
- [ ] Configure environment variables
- [ ] Set up CDN for static assets
- [ ] Enable gzip compression
- [ ] Configure proper caching headers

## Docker

Docker ensures consistency between development and production:

\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate
CMD ["node", "src/server.js"]
\`\`\`

## Environment Variables

Never commit secrets. Use environment variable management:

- **Railway** — Dashboard environment variables
- **Vercel** — Project settings
- **Docker** — .env files or Docker secrets

The key is automating as much of the deployment process as possible.`,
        excerpt: 'A comprehensive checklist and guide for deploying full-stack applications to production.',
        authorId: admin.id,
        published: true,
      },
    }),
  ]);

  // Create comments
  await Promise.all([
    prisma.comment.create({
      data: {
        content: 'Great article! Vite has completely changed my development workflow. The HMR is incredibly fast.',
        postId: posts[0].id,
        authorId: user2.id,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'Really well explained. The layered architecture approach makes so much sense for larger applications.',
        postId: posts[1].id,
        authorId: user2.id,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'This is exactly what I needed to understand JWT properly. Thanks for the security tips!',
        postId: posts[2].id,
        authorId: user1.id,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'React Query is a game changer. The automatic cache invalidation alone saves so much boilerplate.',
        postId: posts[3].id,
        authorId: user1.id,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'I was skeptical about Tailwind at first, but after using it for a week I was completely sold.',
        postId: posts[4].id,
        authorId: user1.id,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'Deployment is often overlooked in tutorials. This checklist is really helpful!',
        postId: posts[5].id,
        authorId: user2.id,
      },
    }),
  ]);

  console.log('✅ Database seeded successfully!');
  console.log(`   📧 Admin: admin@blogplatform.com / admin123`);
  console.log(`   📧 User1: Mayank@example.com / user123`);
  console.log(`   📧 User2: janesmith@example.com / user123`);
}

main()
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
