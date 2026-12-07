## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn
# or
pnpm install
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

The homepage runs without service credentials. To browse the live collections,
copy `.env.example` to `.env.local` and configure the S3/CloudFront and DynamoDB
resources with your own AWS credentials. Collection errors show a retry screen;
the site does not substitute sample photos or records. Admin routes also require
the GitHub OAuth settings and a unique `AUTH_SECRET`.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run test:security # Node.js 22.6+ (native TypeScript stripping)
npm run build
```

The EXIF admin endpoint accepts authenticated requests with a gallery object `key`
under `S3_WEB_PREFIX`, not a URL. Public photo viewing reads optional camera settings
through `mode=metadata` on the photography API. This accepts a validated thumbnail
key, checks that the image is published in the gallery, and reads only its generated
image from the configured S3 bucket. No endpoint proxies visitor-supplied URLs.
