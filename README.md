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

## Vercel collection configuration

The public collection routes have no host restriction and do not require login.
Photography loads S3 objects; vinyl loads DynamoDB. Both use the existing shared
AWS client factory. On Vercel, that factory uses OIDC with `AWS_ROLE_ARN` rather
than local AWS credentials.

Configure the collection variables from `.env.example` in **both Preview and
Production**: `AWS_REGION`, `AWS_ROLE_ARN`, `S3_BUCKET_NAME`,
`S3_THUMBNAIL_PREFIX`, `S3_WEB_PREFIX`, `CLOUDFRONT_DOMAIN`,
`DYNAMODB_VINYL_RECORDS_TABLE`, and `DYNAMODB_VINYL_TRACKS_TABLE`.
The AWS role must trust the appropriate Vercel team/project/environment subject
(a Production-only trust rule does not allow Preview), and allow reads of the
configured S3 bucket and DynamoDB tables. Redeploy after changing environment
variables.

If the homepage works but both `/api/photography?mode=albums` and `/api/vinyl`
return 500, check their Vercel runtime logs for the AWS error before changing
routes. Missing Preview variables and OIDC/IAM access denial can both cause
this symptom. The public responses deliberately omit service configuration
details; the runtime logs retain the error. Do not mask failures with sample
collection data or forward requests to a visitor-supplied host.

The EXIF admin endpoint accepts authenticated requests with a gallery object `key`
under `S3_WEB_PREFIX`, not a URL. Public photo viewing reads optional camera settings
through `mode=metadata` on the photography API. This accepts a validated thumbnail
key, checks that the image is published in the gallery, and reads only its generated
image from the configured S3 bucket. No endpoint proxies visitor-supplied URLs.
