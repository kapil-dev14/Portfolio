// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import Bookshelf from '../sections/Bookshelf';
import PitPass from '../components/ui/PitPass';
import ProfileDialog from '../components/ui/ProfileDialog';
import Hero from '../sections/Hero';

vi.mock('framer-motion', async () => {
  const React = await import('react');
  return {
    useReducedMotion: () => true,
    motion: {
      div: ({ initial, animate, transition, ...props }) => React.createElement('div', props),
    },
  };
});
afterEach(cleanup);

describe('Portfolio interactions', () => {
  it('switches, closes and reopens the project books', () => {
    const { container } = render(<Bookshelf />);
    expect(container.querySelector('#project-spread h3').textContent).toBe('The Unwritten Hour');
    fireEvent.click(container.querySelector('.russet-book'));
    expect(container.querySelector('#project-spread h3').textContent).toBe('Learning Management System');
    expect(container.querySelector('.russet-book').getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Close open book' }));
    expect(container.querySelector('#project-spread').hidden).toBe(true);
    fireEvent.click(container.querySelector('.green-book'));
    expect(container.querySelector('#project-spread h3').textContent).toBe('The Unwritten Hour');
  });

  it('cycles every hobby and returns to Formula 1', () => {
    const { container } = render(<PitPass />);
    const flip = screen.getByRole('button', { name: 'Flip pit pass to next interest' });
    for (const title of ['Football', 'Music', 'Novels', 'Formula 1']) {
      fireEvent.click(flip);
      expect(container.querySelector('.pass-face[aria-hidden="false"] .pass-title').textContent).toBe(title);
    }
  });

  it('opens the profile from the hero button and closes on a project link', () => {
    HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
    HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
    function TestProfile() {
      const ref = useRef(null);
      return <><Hero onOpenProfile={() => ref.current.showModal()} /><ProfileDialog dialogRef={ref} /></>;
    }
    const { container } = render(<TestProfile />);
    fireEvent.click(screen.getByRole('button', { name: 'Profile' }));
    expect(container.querySelector('#profile').open).toBe(true);
    fireEvent.click(screen.getByRole('link', { name: 'My projects' }));
    expect(container.querySelector('#profile').open).toBe(false);
  });
});
