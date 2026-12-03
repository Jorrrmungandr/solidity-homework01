// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Voting {
    // 候选人名 => 票数
    mapping(string => uint256) private votes;

    // 为什么还要一个数组：mapping 无法遍历 / 无法知道有哪些 key，
    // resetVotes 需要"能列举出来的候选人名单"，所以登记过的名字要额外存一份
    string[] private candidateNames;
    mapping(string => bool) private registered;

    event Voted(string candidate, address indexed voter, uint256 newTotal);

    function vote(string calldata candidate) external {
        require(bytes(candidate).length > 0, "empty candidate name");

        if (!registered[candidate]) {
            registered[candidate] = true;
            candidateNames.push(candidate); // calldata string 会拷贝进 storage
        }

        votes[candidate] += 1;
        emit Voted(candidate, msg.sender, votes[candidate]);
    }

    function getVotes(string calldata candidate) external view returns (uint256) {
        return votes[candidate];
    }

    function resetVotes() external {
        uint256 n = candidateNames.length;
        for (uint256 i = 0; i < n; i++) {
            votes[candidateNames[i]] = 0;
        }
    }

    /// @notice 已登记候选人数量（测试/前端用；也说明 reset 只清票数、不清名单）
    function candidateCount() external view returns (uint256) {
        return candidateNames.length;
    }
}
