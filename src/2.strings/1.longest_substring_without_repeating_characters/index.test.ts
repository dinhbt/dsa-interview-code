import LongestSubstringWithoutRepeatingCharacters from './index';

describe('1. Longest Substring Without Repeating Characters', () => {
  const s = new LongestSubstringWithoutRepeatingCharacters();

  describe('Side left right with set', () => {
    test('  - should return 7 when input geeksforgeeks', () => {
      const result = s.lengthOfLongestSubstring('geeksforgeeks');
      expect(result).toEqual(7);
    });

    test('  - should return 6 when input abcdefabcbb', () => {
      const result = s.lengthOfLongestSubstring('abcdefabcbb');
      expect(result).toEqual(6);
    });
  });
});
