import { useEffect, useRef, useState } from 'react';
import type { HTMLAttributes, PointerEvent } from 'react';

const DRAG_THRESHOLD = 7;

interface DragGesture {
  pointerId: number;
  startX: number;
  startY: number;
  startScrollLeft: number;
  dragging: boolean;
  previousSnapType: string;
}

/** Mouse/pen dragging supplements the browser's native touch and trackpad scrolling. */
export const useHorizontalCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const gestureRef = useRef<DragGesture | null>(null);
  // Pointer capture can retarget the click after pointerup to the carousel itself.
  // Keep this flag through pointerup/lostcapture; the next pointerdown resets it.
  const suppressPointerClick = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const element = carouselRef.current;
    if (!element) return;
    const step = Math.min(400, element.clientWidth * 0.85) || 400;
    element.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  const finishGesture = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    gestureRef.current = null;
    if (!gesture.dragging) return;
    const element = event.currentTarget;
    element.style.scrollSnapType = gesture.previousSnapType;
    setIsDragging(false);
    if (element.hasPointerCapture?.(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }
  };

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;

    const onWheel = (event: WheelEvent) => {
      // Native deltaX handles trackpads and browsers that already remap Shift+wheel.
      // Only translate an explicit Shift + vertical wheel; leave page scrolling alone.
      if (!event.shiftKey || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientWidth : 1;
      const maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);
      const next = Math.max(0, Math.min(maxScroll, element.scrollLeft + event.deltaY * unit));
      if (next === element.scrollLeft) return;
      event.preventDefault();
      element.scrollLeft = next;
    };

    // React's delegated wheel listener may be passive, so cancellation belongs here.
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, []);

  const carouselProps: HTMLAttributes<HTMLDivElement> = {
    onPointerDown: (event) => {
      suppressPointerClick.current = false;
      if (event.pointerType === 'touch' || event.button !== 0 || event.isPrimary === false) return;
      gestureRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startScrollLeft: event.currentTarget.scrollLeft,
        dragging: false,
        previousSnapType: event.currentTarget.style.scrollSnapType,
      };
    },
    onPointerMove: (event) => {
      if (event.pointerType === 'touch') return;
      const gesture = gestureRef.current;
      if (!gesture || gesture.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - gesture.startX;
      if (!gesture.dragging) {
        if (Math.abs(deltaX) < DRAG_THRESHOLD || Math.abs(deltaX) < Math.abs(event.clientY - gesture.startY)) return;
        gesture.dragging = true;
        suppressPointerClick.current = true;
        event.currentTarget.style.scrollSnapType = 'none';
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture?.(event.pointerId);
        } catch {
          // A cancelled pointer may no longer be capturable; in-bounds dragging still works.
        }
      }
      event.preventDefault();
      const maxScroll = Math.max(0, event.currentTarget.scrollWidth - event.currentTarget.clientWidth);
      event.currentTarget.scrollLeft = Math.max(0, Math.min(maxScroll, gesture.startScrollLeft - deltaX));
    },
    onPointerUp: finishGesture,
    onPointerCancel: finishGesture,
    onLostPointerCapture: finishGesture,
    onPointerLeave: (event) => {
      if (!gestureRef.current?.dragging) gestureRef.current = null;
      else if (!event.currentTarget.hasPointerCapture?.(event.pointerId)) finishGesture(event);
    },
    onClickCapture: (event) => {
      if (suppressPointerClick.current && event.detail > 0) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    onDragStart: (event) => event.preventDefault(),
    onKeyDown: (event) => {
      if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        scrollCarousel(event.key === 'ArrowLeft' ? 'left' : 'right');
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        event.currentTarget.scrollTo({
          left: event.key === 'Home' ? 0 : Math.max(0, event.currentTarget.scrollWidth - event.currentTarget.clientWidth),
          behavior: 'smooth',
        });
      }
    },
  };

  return { carouselRef, carouselProps, scrollCarousel, isDragging };
};
