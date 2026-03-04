// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ClickerGame {
    mapping(address => uint256) public scores;
    address[] public players;

    // FIX: cap max players untuk mencegah DoS
    uint256 public constant MAX_PLAYERS = 10_000;
    // FIX: cap max players returned
    uint256 public constant MAX_LIMIT = 100;

    event Clicked(address indexed user, uint256 newScore);

    function click() external {
        if (scores[msg.sender] == 0) {
            // FIX: enforce player cap
            require(players.length < MAX_PLAYERS, "Player cap reached");
            players.push(msg.sender);
        }
        scores[msg.sender]++;
        emit Clicked(msg.sender, scores[msg.sender]);
    }

    function getScore(address user) external view returns (uint256) {
        return scores[user];
    }

    // FIX: cap limit untuk mencegah OOG, partial selection sort O(n*limit)
    function getTopPlayers(uint256 limit)
        external
        view
        returns (address[] memory topAddrs, uint256[] memory topScores)
    {
        // FIX: hard cap limit
        if (limit > MAX_LIMIT) limit = MAX_LIMIT;

        uint256 pLen = players.length;
        uint256 len = pLen < limit ? pLen : limit;

        topAddrs = new address[](len);
        topScores = new uint256[](len);

        // FIX: partial selection sort (O(n*limit)) bukan O(n²) full bubble sort
        bool[] memory used = new bool[](pLen);

        for (uint256 i = 0; i < len; i++) {
            uint256 maxScore;
            uint256 maxIdx;
            for (uint256 j = 0; j < pLen; j++) {
                if (!used[j] && scores[players[j]] >= maxScore) {
                    maxScore = scores[players[j]];
                    maxIdx = j;
                }
            }
            topAddrs[i] = players[maxIdx];
            topScores[i] = maxScore;
            used[maxIdx] = true;
        }
    }

    function getTotalPlayers() external view returns (uint256) {
        return players.length;
    }
}
