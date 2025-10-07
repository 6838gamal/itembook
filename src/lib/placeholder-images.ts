import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const imageMap = new Map<string, ImagePlaceholder>(
  data.placeholderImages.map(img => [img.id, img])
);

export function getPlaceholderImage(id: string): ImagePlaceholder {
  const image = imageMap.get(id);
  if (!image) {
    console.warn(`Image with id "${id}" not found.`);
    // Return a default or throw an error
    return {
      id: 'not-found',
      description: 'Image not found',
      imageUrl: 'https://picsum.photos/seed/notfound/400/400',
      imageHint: 'placeholder',
    };
  }
  return image;
}

export const allPlaceholderImages = data.placeholderImages;
