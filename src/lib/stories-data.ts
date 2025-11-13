
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const found = PlaceHolderImages.find(img => img.id === id);
  if (!found) {
    return { imageUrl: 'https://placehold.co/600x400', imageHint: 'placeholder' };
  }
  return { imageUrl: found.imageUrl, imageHint: found.imageHint };
};


export interface StoryItem {
  type: 'image' | 'video';
  url: string;
  hint: string;
}

export interface Story {
  id: string;
  title: string;
  icon: string;
  coverImageUrl: string;
  coverImageHint: string;
  items: StoryItem[];
}

export const communityStories: Story[] = [
  {
    id: 'story-clean',
    title: 'Clean Team',
    icon: '🧹',
    coverImageUrl: findImage('story-clean-cover').imageUrl,
    coverImageHint: findImage('story-clean-cover').imageHint,
    items: [
      { type: 'image', url: findImage('story-clean-1').imageUrl, hint: findImage('story-clean-1').imageHint },
      { type: 'image', url: findImage('story-clean-2').imageUrl, hint: findImage('story-clean-2').imageHint },
    ]
  },
  {
    id: 'story-plantation',
    title: 'Plantation',
    icon: '🌱',
    coverImageUrl: findImage('story-plant-cover').imageUrl,
    coverImageHint: findImage('story-plant-cover').imageHint,
    items: [
      { type: 'image', url: findImage('story-plant-1').imageUrl, hint: findImage('story-plant-1').imageHint },
      { type: 'image', url: findImage('story-plant-2').imageUrl, hint: findImage('story-plant-2').imageHint },
    ]
  },
  {
    id: 'story-help',
    title: 'Help Needy',
    icon: '❤️',
    coverImageUrl: findImage('story-help-cover').imageUrl,
    coverImageHint: findImage('story-help-cover').imageHint,
    items: [
      { type: 'image', url: findImage('story-help-1').imageUrl, hint: findImage('story-help-1').imageHint },
      { type: 'image', url: findImage('story-help-2').imageUrl, hint: findImage('story-help-2').imageHint },
    ]
  }
];
