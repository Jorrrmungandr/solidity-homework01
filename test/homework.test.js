const assert = require("node:assert");
const { ethers } = require("hardhat");

const toArr = (x) => x.map((n) => Number(n));

describe("solidity-homework01", function () {
  let voting, str, roman, arr;

  before(async () => {
    voting = await (await ethers.getContractFactory("Voting")).deploy();
    str = await (await ethers.getContractFactory("StringAlgo")).deploy();
    roman = await (await ethers.getContractFactory("Roman")).deploy();
    arr = await (await ethers.getContractFactory("ArrayAlgo")).deploy();
    await Promise.all(
      [voting, str, roman, arr].map((c) => c.waitForDeployment()),
    );
  });

  /* ---------------- 1. Voting ---------------- */
  describe("1. Voting", () => {
    it("投票累加 / 未投过的候选人返回 0", async () => {
      assert.equal(await voting.getVotes("Alice"), 0n); // 没投过 → 0
      await voting.vote("Alice");
      await voting.vote("Alice");
      await voting.vote("Bob");
      assert.equal(await voting.getVotes("Alice"), 2n);
      assert.equal(await voting.getVotes("Bob"), 1n);
      assert.equal(await voting.candidateCount(), 2n);
    });

    it("多个地址投票都算数", async () => {
      const [, a, b] = await ethers.getSigners();
      // 换一个新候选人，不污染上一条用例
      await voting.connect(a).vote("Carol");
      await voting.connect(b).vote("Carol");
      assert.equal(await voting.getVotes("Carol"), 2n);
    });

    it("resetVotes 清零全部票数，候选人名单保留", async () => {
      await voting.vote("Dave");
      await voting.resetVotes();
      assert.equal(await voting.getVotes("Alice"), 0n);
      assert.equal(await voting.getVotes("Bob"), 0n);
      assert.equal(await voting.getVotes("Carol"), 0n);
      assert.equal(await voting.getVotes("Dave"), 0n);
      assert.equal(await voting.candidateCount(), 4n); // 名单还在
      // 清零后还能继续投
      await voting.vote("Alice");
      assert.equal(await voting.getVotes("Alice"), 1n);
    });

    it("空名字投票会被拒绝", async () => {
      await assert.rejects(voting.vote(""));
    });
  });

  /* ---------------- 2. Reverse String ---------------- */
  describe("2. Reverse String", () => {
    it('"abcde" -> "edcba"', async () => {
      assert.equal(await str.reverse("abcde"), "edcba");
    });
    it("边界：空串 / 单字符 / 回文", async () => {
      assert.equal(await str.reverse(""), "");
      assert.equal(await str.reverse("a"), "a");
      assert.equal(await str.reverse("aba"), "aba");
      assert.equal(await str.reverse("ab"), "ba");
    });
  });

  /* ---------------- 3. 罗马数字 -> 整数 ---------------- */
  describe("3. Roman to Integer", () => {
    const cases = [
      ["III", 3],
      ["IV", 4],
      ["IX", 9],
      ["LVIII", 58],
      ["MCMXCIV", 1994],
      ["MMMCMXCIX", 3999],
    ];
    for (const [input, expect] of cases) {
      it(`${input} -> ${expect}`, async () => {
        assert.equal(await roman.romanToInt(input), BigInt(expect));
      });
    }
    it("非法字符会 revert", async () => {
      await assert.rejects(roman.romanToInt("ABC"));
    });
  });

  /* ---------------- 4. 整数 -> 罗马数字 ---------------- */
  describe("4. Integer to Roman", () => {
    const cases = [
      [3749, "MMMDCCXLIX"],
      [58, "LVIII"],
      [1994, "MCMXCIV"],
      [1, "I"],
      [3999, "MMMCMXCIX"],
      [49, "XLIX"],
      [999, "CMXCIX"],
    ];
    for (const [input, expect] of cases) {
      it(`${input} -> ${expect}`, async () => {
        assert.equal(await roman.intToRoman(input), expect);
      });
    }
    it("1..3999 全部往返一致（romanToInt(intToRoman(n)) === n）", async () => {
      for (let n = 1; n <= 3999; n++) {
        const r = await roman.intToRoman(n);
        const back = await roman.romanToInt(r);
        assert.equal(back, BigInt(n), `n=${n} -> ${r} -> ${back}`);
      }
    });
    it("0 和 4000 会 revert", async () => {
      await assert.rejects(roman.intToRoman(0));
      await assert.rejects(roman.intToRoman(4000));
    });
  });

  /* ---------------- 5. Merge Sorted Array ---------------- */
  describe("5. Merge Sorted Array", () => {
    it("[1,3,5] + [2,4,6] -> [1,2,3,4,5,6]", async () => {
      assert.deepEqual(
        toArr(await arr.merge([1, 3, 5], [2, 4, 6])),
        [1, 2, 3, 4, 5, 6],
      );
    });
    it("带重复元素 + 一方为空", async () => {
      assert.deepEqual(
        toArr(await arr.merge([1, 2, 2, 7], [2, 5])),
        [1, 2, 2, 2, 5, 7],
      );
      assert.deepEqual(toArr(await arr.merge([], [1, 2])), [1, 2]);
      assert.deepEqual(toArr(await arr.merge([1, 2], [])), [1, 2]);
      assert.deepEqual(toArr(await arr.merge([], [])), []);
    });
  });

  /* ---------------- 6. Binary Search ---------------- */
  describe("6. Binary Search", () => {
    const data = [1, 3, 5, 7, 9, 11];
    it("找到目标返回下标", async () => {
      for (let i = 0; i < data.length; i++) {
        assert.equal(Number(await arr.binarySearch(data, data[i])), i);
      }
    });
    it("找不到返回 -1", async () => {
      for (const t of [0, 2, 6, 12]) {
        assert.equal(Number(await arr.binarySearch(data, t)), -1);
      }
    });
    it("边界：空数组 / 单元素", async () => {
      assert.equal(Number(await arr.binarySearch([], 1)), -1);
      assert.equal(Number(await arr.binarySearch([5], 5)), 0);
      assert.equal(Number(await arr.binarySearch([5], 6)), -1);
    });
    it("负数元素也能正确二分", async () => {
      const neg = [-9, -5, -1, 0, 4];
      assert.equal(Number(await arr.binarySearch(neg, -5)), 1);
      assert.equal(Number(await arr.binarySearch(neg, -9)), 0);
      assert.equal(Number(await arr.binarySearch(neg, 4)), 4);
      assert.equal(Number(await arr.binarySearch(neg, -6)), -1);
    });
  });
});
