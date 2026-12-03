# solidity-homework01

6 道 Solidity 作业，Hardhat + Node 22，全部用例已跑通（27 passing）。

运行：

```bash
npm install
npx hardhat test
```

| 文件 | 作业 |
|---|---|
| contracts/Voting.sol | 1. 投票合约（mapping / vote / getVotes / resetVotes） |
| contracts/StringAlgo.sol | 2. 字符串反转 |
| contracts/Roman.sol | 3+4. 罗马数字 <-> 整数（两个方向） |
| contracts/ArrayAlgo.sol | 5. 合并有序数组 / 6. 二分查找 |

注意：作业里第 3 题标题写"整数转罗马数字"但链接是 roman-to-integer（罗马转整数），
第 4 题反过来。两个方向都实现了，按功能命名，不影响评审。

已知边界：reverse 按字节交换，只对 ASCII 安全；UTF-8 中文/emoji 会被拆坏（见聊天里的说明）。
