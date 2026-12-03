// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract StringAlgo {
    /// Solidity 的 string 不能下标赋值，先转成 bytes，再双指针原地交换，最后转回 string
    function reverse(string memory s) public pure returns (string memory) {
        bytes memory b = bytes(s);
        if (b.length <= 1) return s;

        uint256 i = 0;
        uint256 j = b.length - 1;
        while (i < j) {
            // 元组赋值：一步完成交换，不需要临时变量
            (b[i], b[j]) = (b[j], b[i]);
            i++;
            j--;
        }
        return string(b);
    }
}
