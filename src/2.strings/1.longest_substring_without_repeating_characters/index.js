"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var LongestSubstringWithoutRepeatingCharacters = /** @class */ (function () {
    function LongestSubstringWithoutRepeatingCharacters() {
    }
    LongestSubstringWithoutRepeatingCharacters.prototype.lengthOfLongestSubstring = function (s) {
        var charSet = new Set();
        var left = 0;
        var maxLength = 0;
        for (var right = 0; right < s.length; right++) {
            while (charSet.has(s[right])) {
                charSet.delete(s[right]);
                left++;
            }
            charSet.add(s[right]);
            maxLength = Math.max(maxLength, right - left + 1);
        }
        return maxLength;
    };
    return LongestSubstringWithoutRepeatingCharacters;
}());
exports.default = LongestSubstringWithoutRepeatingCharacters;
//# sourceMappingURL=index.js.map