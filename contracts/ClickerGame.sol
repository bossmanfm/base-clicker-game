// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ClickerGame {
    mapping(address => uint256) public scores;
    address[] public players;

    event Clicked(address indexed user, uint256 newScore);

    function click() external {
        if (scores[msg.sender] == 0) {
            players.push(msg.sender);
        }
        scores[msg.sender]++;
        emit Clicked(msg.sender, scores[msg.sender]);
    }

    function getScore(address user) external view returns (uint256) {
        return scores[user];
    }

    function getTopPlayers(uint256 limit)
        external
        view
        returns (address[] memory topAddrs, uint256[] memory topScores)
    {
        uint256 len = players.length < limit ? players.length : limit;
        topAddrs = new address[](len);
        topScores = new uint256[](len);

        address[] memory tmpAddr = new address[](players.length);
        uint256[] memory tmpScore = new uint256[](players.length);
        for (uint256 i = 0; i < players.length; i++) {
            tmpAddr[i] = players[i];
            tmpScore[i] = scores[players[i]];
        }

        for (uint256 i = 0; i < players.length; i++) {
            for (uint256 j = i + 1; j < players.length; j++) {
                if (tmpScore[j] > tmpScore[i]) {
                    (tmpScore[i], tmpScore[j]) = (tmpScore[j], tmpScore[i]);
                    (tmpAddr[i], tmpAddr[j]) = (tmpAddr[j], tmpAddr[i]);
                }
            }
        }

        for (uint256 i = 0; i < len; i++) {
            topAddrs[i] = tmpAddr[i];
            topScores[i] = tmpScore[i];
        }
    }
}
