import fs from "node:fs";
import path from "node:path";

function publicFileExists(relativePath: string): boolean {
  try {
    const fullPath = path.join(process.cwd(), "public", relativePath);
    return fs.existsSync(fullPath);
  } catch {
    return false;
  }
}

export function getLocalAssetStatus() {
  return {
    hasProfilePhoto: publicFileExists("images/rajib-profile.jpg"),
    hasResumePdf: publicFileExists("resume/Rajib-Hossen-Resume.pdf"),
    hasVideoResume: publicFileExists("video/rajib-video-resume.mp4"),
  };
}
