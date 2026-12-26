import assert from 'node:assert/strict';
import test from 'node:test';
import { readGalleryFilters, updateGalleryFilter } from './galleryFilters.ts';

test('gallery filters are restored from a shared or revisited URL', () => {
  const filters = new URLSearchParams('category=Editorial+%26+Print&status=live&q=Newspaper');
  assert.deepEqual(readGalleryFilters(filters), { category: 'Editorial & Print', status: 'Live', search: 'Newspaper' });
  assert.deepEqual(readGalleryFilters(new URLSearchParams('category=unknown&status=unknown')), { category: 'All', status: 'All', search: '' });
});

test('updating one gallery filter preserves the others', () => {
  const filters = new URLSearchParams('status=live&q=Newspaper');
  const category = updateGalleryFilter(filters, 'category', 'Editorial & Print');
  assert.equal(category.toString(), 'status=live&q=Newspaper&category=Editorial+%26+Print');
  assert.equal(updateGalleryFilter(category, 'q', '').toString(), 'status=live&category=Editorial+%26+Print');
  assert.equal(filters.toString(), 'status=live&q=Newspaper');
});
