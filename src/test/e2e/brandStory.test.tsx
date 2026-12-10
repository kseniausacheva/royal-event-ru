import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../LanguageContext';
import Home from '../../pages/Home';
import About from '../../pages/About';

const renderStoryJourney = (path: string) => render(
  <HelmetProvider>
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <Routes>
          <Route path="/:lang" element={<Home />} />
          <Route path="/:lang/about" element={<About />} />
          <Route path="/en/cruises" element={<h1>English Nile cruises</h1>} />
        </Routes>
      </LanguageProvider>
    </MemoryRouter>
  </HelmetProvider>,
);

describe('Brand story visitor journey', () => {
  it('opens the founder story from the actual Russian home page', () => {
    renderStoryJourney('/ru');
    fireEvent.click(screen.getByRole('link', { name: 'Прочитать нашу историю' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Всё началось с одного человека' })).toBeInTheDocument();
    expect(screen.getByText('«Я начинала одна.»')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Следующая глава — уже вместе' })).toBeInTheDocument();
  });

  it('keeps the English brand journey localised and opens related websites safely', () => {
    renderStoryJourney('/en/about');
    const family = screen.getByRole('region', { name: 'Four brands. One story' });
    const wedding = within(family).getByRole('link', { name: 'Royal Event Wedding Planner' });
    expect(wedding).toHaveAttribute('href', 'https://wedding-in-sharm.com/');
    expect(wedding).toHaveAttribute('target', '_blank');
    expect(wedding).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(family).getByRole('link', { name: 'Royal Event Production' })).toHaveAttribute('href', 'https://podcast360studios.com/');
    fireEvent.click(within(family).getByRole('link', { name: 'Royal Event Tours' }));
    expect(screen.getByRole('heading', { name: 'English Nile cruises' })).toBeInTheDocument();
  });
});
