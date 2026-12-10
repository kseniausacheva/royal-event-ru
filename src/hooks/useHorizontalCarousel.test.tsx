import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useHorizontalCarousel } from './useHorizontalCarousel';
import { LanguageProvider } from '../LanguageContext';
import Home from '../pages/Home';

const Fixture = ({ onOpen = vi.fn(), onBubble = vi.fn() }) => {
  const { carouselRef, carouselProps, scrollCarousel, isDragging } = useHorizontalCarousel();
  return (
    <>
      <div ref={carouselRef} {...carouselProps} role="region" aria-label="Videos" tabIndex={0}
        data-dragging={isDragging} onClick={onBubble}>
        <button type="button" onClick={onOpen}><span>First video</span></button>
        <button type="button" onClick={onOpen}>Second video</button>
      </div>
      <button type="button" onClick={() => scrollCarousel('left')}>Previous</button>
      <button type="button" onClick={() => scrollCarousel('right')}>Next</button>
    </>
  );
};

// jsdom has no layout/scroll engine. These mocks change real scrollLeft so the
// assertions exercise resulting navigation, rather than only counting method calls.
const prepareCarousel = (element: HTMLElement, initial = 300) => {
  const clamp = (value: number) => Math.max(0, Math.min(1280, value));
  const captured = new Set<number>();
  const capture = vi.fn((id: number) => captured.add(id));
  const release = vi.fn((id: number) => captured.delete(id));
  Object.defineProperties(element, {
    clientWidth: { configurable: true, value: 320 },
    scrollWidth: { configurable: true, value: 1600 },
    scrollBy: { configurable: true, value: vi.fn((options: ScrollToOptions) => {
      element.scrollLeft = clamp(element.scrollLeft + (options.left ?? 0));
    }) },
    scrollTo: { configurable: true, value: vi.fn((options: ScrollToOptions) => {
      element.scrollLeft = clamp(options.left ?? 0);
    }) },
    setPointerCapture: { configurable: true, value: capture },
    hasPointerCapture: { configurable: true, value: (id: number) => captured.has(id) },
    releasePointerCapture: { configurable: true, value: release },
  });
  element.scrollLeft = initial;
  return { capture, release };
};

// Defining pointer fields directly also works on jsdom versions without PointerEvent.
const pointer = (target: HTMLElement, type: string, values: Record<string, number | string | boolean> = {}) => {
  const event = new Event(type, { bubbles: true, cancelable: true });
  const fields = { pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, clientX: 220, clientY: 20, ...values };
  Object.defineProperties(event, Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, { value }])));
  fireEvent(target, event);
  return event;
};

const wheel = (target: HTMLElement, values: WheelEventInit) => {
  const event = new WheelEvent('wheel', { bubbles: true, cancelable: true, ...values });
  fireEvent(target, event);
  return event;
};

describe('useHorizontalCarousel interactions', () => {
  it('keeps clicks and sub-threshold movement as ordinary video clicks', () => {
    const onOpen = vi.fn();
    render(<Fixture onOpen={onOpen} />);
    const region = screen.getByRole('region', { name: 'Videos' });
    const card = within(region).getByRole('button', { name: 'First video' });
    const { capture } = prepareCarousel(region);
    pointer(card, 'pointerdown');
    pointer(card, 'pointermove', { clientX: 216 });
    pointer(card, 'pointerup', { clientX: 216, buttons: 0 });
    fireEvent.click(card, { detail: 1 });
    expect(region.scrollLeft).toBe(300);
    expect(capture).not.toHaveBeenCalled();
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it('drags after the threshold and suppresses captured pointer clicks until the next down', () => {
    const onOpen = vi.fn();
    const onBubble = vi.fn();
    render(<Fixture onOpen={onOpen} onBubble={onBubble} />);
    const region = screen.getByRole('region', { name: 'Videos' });
    const card = within(region).getByRole('button', { name: 'First video' });
    const { capture, release } = prepareCarousel(region);
    pointer(card, 'pointerdown');
    expect(capture).not.toHaveBeenCalled();
    const move = pointer(card, 'pointermove', { clientX: 100 });
    expect(move.defaultPrevented).toBe(true);
    expect(region.scrollLeft).toBe(420);
    expect(capture).toHaveBeenCalledWith(1);
    expect(region).toHaveAttribute('data-dragging', 'true');
    pointer(region, 'pointerup', { clientX: 100, buttons: 0 });
    pointer(region, 'lostpointercapture', { clientX: 100, buttons: 0 });
    expect(release).toHaveBeenCalledWith(1);
    expect(region).toHaveAttribute('data-dragging', 'false');
    expect(fireEvent.click(region, { detail: 1 })).toBe(false);
    expect(fireEvent.click(card, { detail: 1 })).toBe(false);
    expect(onOpen).not.toHaveBeenCalled();
    expect(onBubble).not.toHaveBeenCalled();

    // Keyboard/programmatic activation has detail 0 and remains available after drag.
    fireEvent.click(card, { detail: 0 });
    expect(onOpen).toHaveBeenCalledOnce();
    fireEvent.click(card, { detail: 1 });
    expect(onOpen).toHaveBeenCalledOnce();
    pointer(card, 'pointerdown', { pointerId: 2 });
    pointer(card, 'pointerup', { pointerId: 2, buttons: 0 });
    fireEvent.click(card, { detail: 1 });
    expect(onOpen).toHaveBeenCalledTimes(2);
  });

  it('supports pen dragging and restores snap after cancellation', () => {
    render(<Fixture />);
    const region = screen.getByRole('region', { name: 'Videos' });
    const { capture, release } = prepareCarousel(region);
    region.style.scrollSnapType = 'x proximity';
    pointer(region, 'pointerdown', { pointerType: 'pen' });
    pointer(region, 'pointermove', { pointerType: 'pen', clientX: 170 });
    expect(region.scrollLeft).toBe(350);
    expect(capture).toHaveBeenCalledWith(1);
    expect(region.style.scrollSnapType).toBe('none');
    pointer(region, 'pointercancel', { pointerType: 'pen', buttons: 0 });
    expect(release).toHaveBeenCalledWith(1);
    expect(region.style.scrollSnapType).toBe('x proximity');
    expect(region).toHaveAttribute('data-dragging', 'false');
  });

  it('leaves touch gestures native and does not capture or cancel them', () => {
    const onOpen = vi.fn();
    render(<Fixture onOpen={onOpen} />);
    const region = screen.getByRole('region', { name: 'Videos' });
    const card = within(region).getByRole('button', { name: 'First video' });
    const { capture } = prepareCarousel(region);
    const down = pointer(card, 'pointerdown', { pointerType: 'touch' });
    const move = pointer(card, 'pointermove', { pointerType: 'touch', clientX: 50 });
    const up = pointer(card, 'pointerup', { pointerType: 'touch', clientX: 50, buttons: 0 });
    expect([down, move, up].every((event) => !event.defaultPrevented)).toBe(true);
    expect(capture).not.toHaveBeenCalled();
    expect(region.scrollLeft).toBe(300);
    fireEvent.click(card, { detail: 1 });
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it('converts Shift+wheel while leaving ordinary wheel, trackpad and browser-mapped deltaX alone', () => {
    render(<Fixture />);
    const region = screen.getByRole('region', { name: 'Videos' });
    prepareCarousel(region);
    expect(wheel(region, { deltaY: 80 }).defaultPrevented).toBe(false);
    expect(wheel(region, { deltaX: 80 }).defaultPrevented).toBe(false);
    expect(wheel(region, { deltaX: 80, shiftKey: true }).defaultPrevented).toBe(false);
    expect(region.scrollLeft).toBe(300);
    expect(wheel(region, { deltaY: 80, shiftKey: true }).defaultPrevented).toBe(true);
    expect(region.scrollLeft).toBe(380);
    expect(wheel(region, { deltaY: 2, deltaMode: 1, shiftKey: true }).defaultPrevented).toBe(true);
    expect(region.scrollLeft).toBe(412);
    expect(wheel(region, { deltaY: 80, shiftKey: true, ctrlKey: true }).defaultPrevented).toBe(false);
    region.scrollLeft = 1280;
    expect(wheel(region, { deltaY: 80, shiftKey: true }).defaultPrevented).toBe(false);
  });

  it('scrolls with adjacent controls and region Arrow/Home/End keys without hijacking child keys', () => {
    render(<Fixture />);
    const region = screen.getByRole('region', { name: 'Videos' });
    prepareCarousel(region);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(region.scrollLeft).toBe(572);
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(region.scrollLeft).toBe(300);
    region.focus();
    expect(fireEvent.keyDown(region, { key: 'ArrowRight' })).toBe(false);
    expect(region.scrollLeft).toBe(572);
    fireEvent.keyDown(region, { key: 'ArrowLeft' });
    expect(region.scrollLeft).toBe(300);
    fireEvent.keyDown(region, { key: 'End' });
    expect(region.scrollLeft).toBe(1280);
    fireEvent.keyDown(region, { key: 'Home' });
    expect(region.scrollLeft).toBe(0);
    const card = within(region).getByRole('button', { name: 'First video' });
    expect(fireEvent.keyDown(card, { key: 'ArrowRight' })).toBe(true);
    expect(region.scrollLeft).toBe(0);
  });
});

describe('Home video carousel regression', () => {
  it('wires drag to the real cards, avoids opening a video on drag, and keeps normal click working', () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/ru']}>
          <LanguageProvider><Home /></LanguageProvider>
        </MemoryRouter>
      </HelmetProvider>,
    );
    const region = screen.getByRole('region', { name: 'Видео мероприятий' });
    const card = within(region).getAllByRole('button')[0];
    const label = card.getAttribute('aria-label')!.replace('Смотреть видео: ', '');
    const { capture } = prepareCarousel(region);
    expect(region).not.toHaveClass('scrollbar-hide');
    expect(region).toHaveAttribute('tabindex', '0');
    for (const video of region.querySelectorAll('video')) expect(video).not.toHaveAttribute('src');

    pointer(card, 'pointerdown');
    pointer(card, 'pointermove', { clientX: 100 });
    pointer(region, 'pointerup', { clientX: 100, buttons: 0 });
    fireEvent.click(card, { detail: 1 });
    expect(region.scrollLeft).toBe(420);
    expect(capture).toHaveBeenCalledWith(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Следующие видео' }));
    expect(region.scrollLeft).toBe(692);
    pointer(card, 'pointerdown', { pointerId: 2 });
    pointer(card, 'pointerup', { pointerId: 2, buttons: 0 });
    fireEvent.click(card, { detail: 1 });
    const dialog = screen.getByRole('dialog', { name: label });
    expect(dialog).toBeInTheDocument();
    expect(dialog.querySelector('video')).toHaveAttribute('src', expect.stringContaining('/videos/'));
  });
});
