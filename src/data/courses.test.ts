import { expect, test, describe } from 'vitest';
import { courses } from './courses';

describe('Course Data Validation', () => {
  test('all course IDs should be unique', () => {
    const ids = courses.map(c => c.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  test('all courses should have at least one module', () => {
    courses.forEach(course => {
      expect(course.modules.length).toBeGreaterThan(0);
    });
  });

  test('all courses should have a non-empty title and description', () => {
    courses.forEach(course => {
      expect(course.title.trim().length).toBeGreaterThan(0);
      expect(course.desc.trim().length).toBeGreaterThan(0);
    });
  });

  test('all courses should have valid syllabus items', () => {
    courses.forEach(course => {
      expect(course.syllabus.length).toBeGreaterThan(0);
      course.syllabus.forEach(item => {
        expect(item.trim().length).toBeGreaterThan(0);
      });
    });
  });

  test('image URLs should follow standard pattern', () => {
    courses.forEach(course => {
      expect(course.imgUrl).toMatch(/^\/images\//);
    });
  });
});
