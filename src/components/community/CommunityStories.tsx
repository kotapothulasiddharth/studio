
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { communityStories } from '@/lib/stories-data';
import type { Story, StoryItem } from '@/lib/stories-data';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CommunityStories() {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeStory) {
      const currentItem = activeStory.items[activeItemIndex];
      
      const startTimer = () => {
        if (progressRef.current) {
          progressRef.current.style.animation = 'none';
          void progressRef.current.offsetWidth; // Trigger reflow
          progressRef.current.style.animation = '';
        }

        timerRef.current = setTimeout(() => {
          handleNextItem();
        }, 5000); // 5-second duration for each story item
      };

      startTimer();

      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }
  }, [activeStory, activeItemIndex]);

  const handleStoryClick = (story: Story) => {
    setActiveStory(story);
    setActiveItemIndex(0);
  };

  const handleClose = () => {
    setActiveStory(null);
    setActiveItemIndex(0);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleNextItem = () => {
    if (activeStory && activeItemIndex < activeStory.items.length - 1) {
      setActiveItemIndex(prev => prev + 1);
    } else {
      handleClose(); // Close when the last item finishes
    }
  };

  const handlePrevItem = () => {
    if (activeItemIndex > 0) {
      setActiveItemIndex(prev => prev - 1);
    }
  };

  const currentItem = activeStory?.items[activeItemIndex];

  return (
    <>
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {communityStories.map(story => (
          <div key={story.id} className="flex-shrink-0 text-center cursor-pointer group" onClick={() => handleStoryClick(story)}>
            <div className="relative w-20 h-20 rounded-full p-1 border-2 border-dashed border-primary/50 group-hover:border-primary transition-all duration-300 group-hover:scale-110">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-muted flex items-center justify-center text-3xl">
                <Image src={story.coverImageUrl} alt={story.title} layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-black/20"></div>
                <span className="relative text-white drop-shadow-lg">{story.icon}</span>
              </div>
            </div>
            <p className="text-xs mt-2 font-medium text-muted-foreground group-hover:text-foreground transition-colors">{story.title}</p>
          </div>
        ))}
      </div>

      {activeStory && currentItem && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center story-viewer"
          onClick={(e) => e.target === e.currentTarget && handleClose()} // Close on backdrop click
        >
          <div className="relative w-full max-w-[400px] aspect-[9/16] bg-black rounded-lg overflow-hidden shadow-2xl">
            {/* Progress Bars */}
            <div className="absolute top-2 left-2 right-2 flex gap-1 z-20">
              {activeStory.items.map((_, index) => (
                <div key={index} className="h-1 bg-white/30 flex-1 rounded-full">
                  <div 
                    ref={index === activeItemIndex ? progressRef : null}
                    className={cn(
                        "h-full bg-white rounded-full",
                        index < activeItemIndex && "w-full",
                        index === activeItemIndex && "w-0 story-progress-bar active"
                    )}
                    style={{animationDuration: '5s'}}
                  />
                </div>
              ))}
            </div>

            {/* Story Header */}
            <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-lg">{activeStory.icon}</div>
                <p className="text-white text-sm font-bold">{activeStory.title}</p>
            </div>
            
            {/* Close Button */}
            <button onClick={handleClose} className="absolute top-4 right-4 text-white z-20">
              <X size={24} />
            </button>

            {/* Content */}
            <Image 
                key={currentItem.url}
                src={currentItem.url} 
                alt="Story content" 
                layout="fill" 
                objectFit="cover"
                className="animate-[story-fade-in_0.5s_ease-in-out]"
                data-ai-hint={currentItem.hint}
            />

            {/* Navigation */}
            <div className="absolute inset-0 flex justify-between items-center z-10">
                <button onClick={handlePrevItem} className="h-full w-1/3" />
                <button onClick={handleNextItem} className="h-full w-1/3" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
