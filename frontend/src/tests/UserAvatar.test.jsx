import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import UserAvatar from '../components/users/UserAvatar';

describe('UserAvatar', () => {
  it('exibe <img> quando avatar URL é fornecida', () => {
    render(<UserAvatar avatar="https://example.com/photo.jpg" name="João" />);
    const img = screen.getByRole('img');
    expect(img).toBeInTheDocument();
  });

  it('exibe inicial do nome quando sem avatar', () => {
    render(<UserAvatar name="Maria" />);
    expect(screen.getByText('M')).toBeInTheDocument();
  });
});
