import { t } from '@/i18n';
export interface UploadedImageResult {
  deleteUrl?: string;
  directUrl: string;
  provider: 'imgbb';
  viewerUrl?: string;
}

interface UploadImageToImgBbOptions {
  apiKey: string;
  fileName: string;
  image: Blob;
}

interface ImgBbUploadResponse {
  data?: {
    delete_url?: string;
    url?: string;
    url_viewer?: string;
  };
  error?: {
    message?: string;
  };
  status?: number;
  success?: boolean;
}

const getResponseErrorMessage = (payload: ImgBbUploadResponse, status: number) => {
  const message = payload.error?.message?.trim();
  if (message) {
    return message;
  }

  if (status === 400) {
    return t('notices.imgbbRejected');
  }

  if (status === 401 || status === 403) {
    return t('notices.imgbbKeyRejected');
  }

  if (status >= 500) {
    return t('notices.imgbbUnavailable');
  }

  return t('notices.imgbbNotAccepted');
};

export const uploadImageToImgBb = async (
  options: UploadImageToImgBbOptions
): Promise<UploadedImageResult> => {
  const apiKey = options.apiKey.trim();
  if (!apiKey) {
    throw new Error(t('notices.imgbbKeyMissing'));
  }

  const body = new FormData();
  body.append('image', options.image, options.fileName);
  body.append('name', options.fileName.replace(/\.[^.]+$/, ''));

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    body
  });

  const payload = await response.json() as ImgBbUploadResponse;

  if (!response.ok || !payload.success || !payload.data?.url) {
    throw new Error(getResponseErrorMessage(payload, response.status));
  }

  return {
    deleteUrl: payload.data.delete_url,
    directUrl: payload.data.url,
    provider: 'imgbb',
    viewerUrl: payload.data.url_viewer
  };
};

export const copyTextToClipboard = async (value: string) => {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    throw new Error(t('notices.clipboardUnavailable'));
  }

  await navigator.clipboard.writeText(value);
};
