// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract ArrayAlgo {
    function merge(uint256[] memory a, uint256[] memory b)
        public
        pure
        returns (uint256[] memory merged)
    {
        merged = new uint256[](a.length + b.length);

        uint256 i = 0; // a 的指针
        uint256 j = 0; // b 的指针
        uint256 k = 0; // 结果指针

        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) {
                merged[k++] = a[i++]; // 相等时先取 a，保证稳定
            } else {
                merged[k++] = b[j++];
            }
        }
        while (i < a.length) merged[k++] = a[i++]; // 收尾
        while (j < b.length) merged[k++] = b[j++];
    }

    function binarySearch(int256[] memory arr, int256 target)
        public
        pure
        returns (int256 index)
    {
        int256 lo = 0;
        int256 hi = int256(arr.length); 

        while (lo < hi) {
            int256 mid = lo + (hi - lo) / 2;
            int256 v = arr[uint256(mid)]; 
            if (v == target) return mid;
            if (v < target) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return -1;
    }
}
