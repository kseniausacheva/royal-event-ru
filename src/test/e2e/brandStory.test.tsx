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
  it('opens the company story and its first chapter from the actual Russian home page', () => {
    renderStoryJourney('/ru');
    expect(screen.getByText('96258890')).toBeInTheDocument();
    expect(screen.getByText('Apartment 24, Building 11, Group 74, Phase 7, New Madinaty')).toBeInTheDocument();
    expect(screen.getByText('New Cairo, 0000')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Прочитать нашу историю' }));
    expect(screen.getByRole('heading', { level: 1, name: 'От первых идей — к международным событиям' })).toBeInTheDocument();
    expect(screen.getByText('Сила команды. Свобода идей. Масштаб возможностей.')).toBeInTheDocument();
    expect(screen.getByRole('article', { name: 'Камера, море и первые истории' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Следующая глава — уже вместе' })).toBeInTheDocument();
  });

  it('keeps the English brand journey localised and opens related websites safely', () => {
    renderStoryJourney('/en/about');
    const family = screen.getByRole('region', { name: 'Four brands. One story' });
    expect(within(family).getAllByRole('img')).toHaveLength(4);
    expect(screen.getByText('96258890')).toBeInTheDocument();
    const wedding = within(family).getByRole('link', { name: 'Royal Event Wedding Planner' });
    expect(wedding).toHaveAttribute('href', 'https://www.wedding-in-sharm.com/');
    expect(wedding).toHaveAttribute('target', '_blank');
    expect(wedding).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(family).getByRole('link', { name: 'Royal Event Production' })).toHaveAttribute('href', 'https://podcast360studios.com/');
    fireEvent.click(within(family).getByRole('link', { name: 'Royal Event Tours' }));
    expect(screen.getByRole('heading', { name: 'English Nile cruises' })).toBeInTheDocument();
  });
});
