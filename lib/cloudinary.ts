export const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";
export const isCloudinaryConfigured = Boolean(cloudName);

/** Build a delivery URL for a Cloudinary public id, e.g. cld("courses/python", { w: 800 }). */
export function cld(publicId: string, opts: { w?: number; h?: number } = {}) {
  if (!cloudName) return "";
  const t = ["f_auto", "q_auto", opts.w && `w_${opts.w}`, opts.h && `h_${opts.h}`, (opts.w || opts.h) && "c_fill"]
    .filter(Boolean)
    .join(",");
  return `https://res.cloudinary.com/${cloudName}/image/upload/${t}/${publicId}`;
}
