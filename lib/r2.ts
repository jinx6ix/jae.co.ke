// lib/r2.ts — Cloudflare R2 storage for website images
//
// All website images are now served from Cloudflare R2 instead of local
// public/ files. Configure these env vars:
//   R2_ACCOUNT_ID   — Cloudflare account ID
//   R2_ACCESS_KEY_ID — R2 access key
//   R2_SECRET_ACCESS_KEY — R2 secret key
//   R2_BUCKET_NAME   — R2 bucket name
//   R2_PUBLIC_DOMAIN — Public domain for the R2 bucket (e.g. https://images.jaetravel.co.ke)

import { S3Client, GetObjectCommand, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const r2Client = new S3Client({
  endpoint: process.env.R2_ENDPOINT || `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  region: "auto",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function uploadToR2(key: string, body: Buffer | Uint8Array, contentType: string): Promise<string> {
  await r2Client.send(new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
    Body: body,
    ContentType: contentType,
  }));
  return getR2Url(key);
}

export function getR2Url(key: string): string {
  const domain = process.env.R2_PUBLIC_DOMAIN || "";
  return domain ? `${domain.replace(/\/$/, "")}/${key}` : `https://${process.env.R2_BUCKET_NAME}.${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${key}`;
}

export async function getR2SignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
  });
  return getSignedUrl(r2Client, command, { expiresIn });
}

export async function deleteFromR2(key: string): Promise<void> {
  await r2Client.send(new DeleteObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
  }));
}

export function r2ImageUrl(key: string): string {
  return getR2Url(key);
}
