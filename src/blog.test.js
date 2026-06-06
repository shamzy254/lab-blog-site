import { describe, expect, it } from 'vitest';
import blogData from './blog.js';

describe('blog data', () => {
  it('has a valid site title and author', () => {
    expect(blogData.siteTitle).toBe('Mila Writes');
    expect(blogData.author).toBe('Mila Thompson');
  });

  it('includes at least three posts', () => {
    expect(blogData.posts).toHaveLength(3);
    expect(blogData.posts[0]).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        title: expect.any(String),
        summary: expect.any(String),
      })
    );
  });
});
