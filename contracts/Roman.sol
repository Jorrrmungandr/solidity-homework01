// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Roman {
    /* ------------------------- 罗马数字 -> 整数 ------------------------- */

    /// @notice "MCMXCIV" -> 1994
    /// @dev 从右往左扫：当前值 < 右边值 就减，否则加。
    ///      用 uint256 不会下溢，因为要减的时候右边那位已经加进 total 了，total >= prev > cur
    function romanToInt(string memory s) public pure returns (uint256 total) {
        bytes memory b = bytes(s);
        require(b.length > 0, "Roman: empty");

        uint256 prev = 0; // 右边一位代表的数值
        for (uint256 i = b.length; i > 0; i--) {
            uint256 cur = charToValue(b[i - 1]);
            if (cur < prev) {
                total -= cur;
            } else {
                total += cur;
            }
            prev = cur;
        }
    }

    function charToValue(bytes1 c) private pure returns (uint256) {
        if (c == "I") return 1;
        if (c == "V") return 5;
        if (c == "X") return 10;
        if (c == "L") return 50;
        if (c == "C") return 100;
        if (c == "D") return 500;
        if (c == "M") return 1000;
        revert("Roman: invalid char");
    }

    /* ------------------------- 整数 -> 罗马数字 ------------------------- */

    function intToRoman(uint256 num) public pure returns (string memory out) {
        require(num >= 1 && num <= 3999, "Roman: out of range");

        string[13] memory sym = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
        // 字面量数组默认推断成最小类型（这里会推成 uint16），必须显式给第一个元素转型
        uint256[13] memory val = [uint256(1000), 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];

        for (uint256 i = 0; i < 13; i++) {
            while (num >= val[i]) {
                out = string.concat(out, sym[i]);
                num -= val[i];
            }
        }
    }
}
