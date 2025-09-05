// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.28;

contract Lock {
    uint public unlockTime;
    address payable public owner;

    event Withdrawal(uint amount, uint when);

    constructor(uint _unlockTime) payable {
        require(block.timestamp < _unlockTime,"Unlock time is in the past");
        unlockTime = _unlockTime;
        owner = payable(msg.sender);
    }

    function Withdraw() public {
        require(block.timestamp >= unlockTime,"You can't withdraw yet");
        require(msg.sender == owner,"You aren't the owner");

        emit Withdrawal(address(this).balance,block.timestamp);
        owner.transfer(address(this).balance);
    }
}