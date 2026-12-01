
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract Bank {

    mapping(address => uint256) private _balances;

    event Deposit(address indexed owner, uint amount);
    event Withdraw(address indexed owner, uint amount);

    // Deposit ETH
    function deposit() public payable {
        require(msg.value > 0, "Deposit money is zero");

        _balances[msg.sender] += msg.value;

        emit Deposit(msg.sender, msg.value);
    }

    // Withdraw ETH
    function withdraw(uint amount) public {
        require(amount > 0, "Amount must be greater than zero");
        require(amount <= _balances[msg.sender], "Not enough money");

        _balances[msg.sender] -= amount;

        (bool success, ) = payable(msg.sender).call{value: amount}("");
require(success, "Transfer failed");

        emit Withdraw(msg.sender, amount);
    }

    // Check balance
    function checkBalance() public view returns (uint) {
        return _balances[msg.sender];
    }
}
